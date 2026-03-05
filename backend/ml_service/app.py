"""
──────────────────────────────────────────────────────────────
Mr.Dr. — Flask ML Prediction API
──────────────────────────────────────────────────────────────

REST API that serves the trained Random Forest model.

Endpoints:
  POST /predict   — Accepts symptom list → returns disease prediction
  GET  /health    — Health-check for the Express backend
  GET  /info      — Model metadata (accuracy, classes, etc.)

Expected by Express backend at:
  http://localhost:5000/predict

Request format:
  POST /predict
  {
    "symptoms": ["headache", "fever", "muscle_pain"]
  }

Response format:
  {
    "predicted_disease": "Viral Fever",
    "confidence_score": 92.5,
    "risk_level": "Moderate",
    "top_3": [
      { "disease": "Viral Fever", "confidence": 92.5 },
      { "disease": "Malaria", "confidence": 4.2 },
      { "disease": "Dengue", "confidence": 2.1 }
    ]
  }

Usage:
  cd backend/ml_service
  python train_model.py   # train first
  python app.py           # start API

Author: Mr.Dr. by GS
"""

import os
import json
import time
import logging
import numpy as np
import joblib
from flask import Flask, request, jsonify
from flask_cors import CORS

# ── Configuration ────────────────────────────────────────────
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(SCRIPT_DIR, 'model')
PORT = int(os.environ.get('ML_PORT', 5002))

# ── Logging ──────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] %(message)s',
    datefmt='%H:%M:%S',
)
log = logging.getLogger('mrdr-ml')

# ── Flask App ────────────────────────────────────────────────
app = Flask(__name__)
CORS(app)

# ── Load Model Artifacts ────────────────────────────────────
model = None
symptom_columns = None
label_encoder = None
metadata = None


def load_model():
    """Load trained model artifacts from disk."""
    global model, symptom_columns, label_encoder, metadata

    model_path = os.path.join(MODEL_DIR, 'mrdr_model.joblib')
    columns_path = os.path.join(MODEL_DIR, 'symptom_columns.joblib')
    encoder_path = os.path.join(MODEL_DIR, 'label_encoder.joblib')
    metadata_path = os.path.join(MODEL_DIR, 'model_metadata.json')

    if not all(os.path.exists(p) for p in [model_path, columns_path, encoder_path]):
        log.error('❌  Model files not found! Run train_model.py first.')
        log.error(f'   Expected at: {MODEL_DIR}/')
        return False

    model = joblib.load(model_path)
    symptom_columns = joblib.load(columns_path)
    label_encoder = joblib.load(encoder_path)

    if os.path.exists(metadata_path):
        with open(metadata_path) as f:
            metadata = json.load(f)

    log.info(f'✅  Model loaded: {len(symptom_columns)} features, {len(label_encoder.classes_)} diseases')
    log.info(f'   Accuracy: {metadata.get("accuracy", "N/A") if metadata else "N/A"}')

    return True


# ── Symptom Matching ─────────────────────────────────────────
def match_symptom(user_symptom, columns):
    """
    Fuzzy-match a user-provided symptom to a dataset column name.

    User may send: "headache", "Headache", "head ache", "high fever"
    Dataset has:   "headache", "high_fever", etc.

    Strategy:
      1. Exact match (case-insensitive)
      2. Underscore-replaced match ("high fever" → "high_fever")
      3. Substring match (partial)
    """
    s = user_symptom.lower().strip()

    # 1. Exact match
    if s in columns:
        return s

    # 2. Underscore variant
    s_under = s.replace(' ', '_')
    if s_under in columns:
        return s_under

    # Space variant (reverse)
    s_space = s.replace('_', ' ')
    for col in columns:
        if col.replace('_', ' ') == s_space:
            return col

    # 3. Substring match (prefer shortest column that contains the symptom)
    matches = [col for col in columns if s_under in col or s in col.replace('_', ' ')]
    if matches:
        return min(matches, key=len)  # shortest = most specific

    return None


def symptoms_to_vector(symptom_list):
    """Convert a list of symptom strings to a binary feature vector."""
    columns_lower = [c.lower().strip() for c in symptom_columns]
    vector = np.zeros(len(symptom_columns), dtype=np.float32)

    matched = []
    unmatched = []

    for symptom in symptom_list:
        col = match_symptom(symptom, columns_lower)
        if col is not None:
            idx = columns_lower.index(col)
            vector[idx] = 1.0
            matched.append((symptom, symptom_columns[idx]))
        else:
            unmatched.append(symptom)

    return vector, matched, unmatched


# ── Risk Level Assignment ────────────────────────────────────
HIGH_RISK_DISEASES = {
    'Heart attack', 'Paralysis (brain hemorrhage)', 'hepatitis A',
    'Hepatitis B', 'Hepatitis C', 'Hepatitis D', 'Hepatitis E',
    'AIDS', 'Tuberculosis', 'Pneumonia', 'Dengue', 'Malaria',
    'Typhoid', 'Alcoholic hepatitis',
}

MODERATE_RISK_DISEASES = {
    'Diabetes', 'Hypertension', 'Hyperthyroidism', 'Hypothyroidism',
    'Bronchial Asthma', 'Jaundice', 'Chronic cholestasis',
    'Peptic ulcer diseae', 'Gastroenteritis', 'Migraine',
    'Cervical spondylosis', 'Osteoarthristis', 'Urinary tract infection',
    'Dimorphic hemmorhoids(piles)', 'Varicose veins', 'Hypoglycemia',
}


def get_risk_level(disease):
    """Assign risk level based on disease severity."""
    if disease in HIGH_RISK_DISEASES:
        return 'High'
    if disease in MODERATE_RISK_DISEASES:
        return 'Moderate'
    return 'Low'


# ── API Endpoints ────────────────────────────────────────────

@app.route('/predict', methods=['POST'])
def predict():
    """
    Main prediction endpoint.
    Expects JSON: { "symptoms": ["headache", "fever", ...] }
    """
    start_time = time.time()

    if model is None:
        return jsonify({
            'error': 'Model not loaded',
            'message': 'Run train_model.py first',
        }), 503

    data = request.get_json(silent=True)
    if not data or 'symptoms' not in data:
        return jsonify({
            'error': 'Invalid request',
            'message': 'Request body must include "symptoms" array',
            'example': {'symptoms': ['headache', 'fever', 'nausea']},
        }), 400

    symptoms = data['symptoms']
    if not isinstance(symptoms, list) or len(symptoms) == 0:
        return jsonify({
            'error': 'Invalid symptoms',
            'message': '"symptoms" must be a non-empty array of strings',
        }), 400

    # Convert symptoms → binary vector
    vector, matched, unmatched = symptoms_to_vector(symptoms)

    if len(matched) == 0:
        return jsonify({
            'error': 'No symptoms matched',
            'message': 'None of the provided symptoms matched our dataset',
            'unmatched_symptoms': unmatched,
            'available_symptoms_sample': sorted(symptom_columns[:20]),
        }), 400

    # Predict
    vector_2d = vector.reshape(1, -1)
    probabilities = model.predict_proba(vector_2d)[0]
    predicted_idx = np.argmax(probabilities)
    confidence = float(probabilities[predicted_idx]) * 100

    predicted_disease = label_encoder.inverse_transform([predicted_idx])[0]

    # Top 3 predictions
    top_3_indices = np.argsort(probabilities)[::-1][:3]
    top_3 = []
    for idx in top_3_indices:
        disease = label_encoder.inverse_transform([idx])[0]
        conf = float(probabilities[idx]) * 100
        top_3.append({
            'disease': disease,
            'confidence': round(conf, 2),
            'risk_level': get_risk_level(disease),
        })

    elapsed = round((time.time() - start_time) * 1000, 1)

    response = {
        'predicted_disease': predicted_disease,
        'confidence_score': round(confidence, 2),
        'risk_level': get_risk_level(predicted_disease),
        'top_3': top_3,
        'matched_symptoms': [m[1] for m in matched],
        'unmatched_symptoms': unmatched,
        'inference_time_ms': elapsed,
    }

    log.info(
        f'🔮  Prediction: {predicted_disease} ({confidence:.1f}%) '
        f'| {len(matched)} matched, {len(unmatched)} unmatched '
        f'| {elapsed}ms'
    )

    return jsonify(response), 200


@app.route('/health', methods=['GET'])
def health():
    """Health-check endpoint for the Express backend."""
    return jsonify({
        'status': 'ok',
        'service': 'Mr.Dr. ML API',
        'model_loaded': model is not None,
        'model_accuracy': metadata.get('accuracy') if metadata else None,
        'n_diseases': len(label_encoder.classes_) if label_encoder else 0,
        'n_features': len(symptom_columns) if symptom_columns else 0,
        'timestamp': time.strftime('%Y-%m-%dT%H:%M:%SZ'),
    }), 200


@app.route('/info', methods=['GET'])
def info():
    """Return full model metadata."""
    if metadata is None:
        return jsonify({'error': 'No metadata available'}), 404

    return jsonify(metadata), 200


@app.route('/symptoms', methods=['GET'])
def list_symptoms():
    """Return all recognised symptom names (for frontend autocomplete)."""
    if symptom_columns is None:
        return jsonify({'error': 'Model not loaded'}), 503

    return jsonify({
        'count': len(symptom_columns),
        'symptoms': sorted(symptom_columns),
    }), 200


# ── Entry Point ──────────────────────────────────────────────
if __name__ == '__main__':
    log.info('=' * 55)
    log.info('   Mr.Dr. ML Prediction API')
    log.info('=' * 55)

    if load_model():
        log.info(f'🚀  Starting Flask server on port {PORT}')
        app.run(host='0.0.0.0', port=PORT, debug=False)
    else:
        log.error('⚠️  Cannot start without a trained model.')
        log.error('   Run: python train_model.py')
