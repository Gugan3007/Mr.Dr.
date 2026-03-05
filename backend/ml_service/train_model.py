"""
──────────────────────────────────────────────────────────────
Mr.Dr. — ML Model Training Pipeline
──────────────────────────────────────────────────────────────

Trains a Random Forest classifier on `mydr_large_dataset.csv`
and saves the model + metadata so the Flask API can load it.

Dataset:
  • 132 binary symptom columns (0/1)
  • 1 target column: "prognosis" (disease label)
  • ~4200 rows, 41 unique diseases

Outputs (saved to ./model/):
  • mrdr_model.joblib       — trained RandomForest model
  • symptom_columns.joblib  — ordered list of 132 symptom feature names
  • label_encoder.joblib    — LabelEncoder (disease ↔ integer)
  • training_report.txt     — accuracy, classification report

Usage:
  cd backend/ml_service
  pip install -r requirements.txt
  python train_model.py

Author: Mr.Dr. by GS
"""

import os
import sys
import time
import json
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
)

# ── Paths ────────────────────────────────────────────────────
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(SCRIPT_DIR, '..', 'ml_dataset', 'mydr_large_dataset.csv')
MODEL_DIR = os.path.join(SCRIPT_DIR, 'model')

os.makedirs(MODEL_DIR, exist_ok=True)


def load_dataset():
    """Load and validate the CSV dataset."""
    print('📂  Loading dataset...')

    if not os.path.exists(DATASET_PATH):
        print(f'❌  Dataset not found at: {DATASET_PATH}')
        sys.exit(1)

    df = pd.read_csv(DATASET_PATH)

    # Strip whitespace from column names and target values
    df.columns = df.columns.str.strip()
    df['prognosis'] = df['prognosis'].str.strip()

    print(f'   Rows: {len(df)}')
    print(f'   Columns: {len(df.columns)}')
    print(f'   Diseases: {df["prognosis"].nunique()}')
    print(f'   Disease list: {sorted(df["prognosis"].unique())}')

    return df


def preprocess(df):
    """Separate features and labels, encode labels."""
    print('\n🔧  Preprocessing...')

    # Feature columns = everything except prognosis
    symptom_columns = [col for col in df.columns if col != 'prognosis']

    X = df[symptom_columns].values.astype(np.float32)
    y_raw = df['prognosis'].values

    # Encode disease labels as integers
    le = LabelEncoder()
    y = le.fit_transform(y_raw)

    print(f'   Feature matrix shape: {X.shape}')
    print(f'   Label classes: {len(le.classes_)}')

    return X, y, symptom_columns, le


def train(X, y, le):
    """Train a Random Forest classifier with cross-validation."""
    print('\n🚀  Training Random Forest...')
    start = time.time()

    # 80/20 train-test split (stratified to handle class imbalance)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print(f'   Train set: {X_train.shape[0]} samples')
    print(f'   Test set:  {X_test.shape[0]} samples')

    # Random Forest — 300 trees, no depth limit for maximum accuracy
    model = RandomForestClassifier(
        n_estimators=300,
        max_depth=None,       # let trees grow fully — dataset is clean
        min_samples_split=2,  # default — fine for 4200 rows
        min_samples_leaf=1,   # default — maximise precision
        random_state=42,
        n_jobs=-1,             # use all CPU cores
    )

    model.fit(X_train, y_train)
    elapsed = time.time() - start
    print(f'   Training time: {elapsed:.2f}s')

    # ── Evaluate ─────────────────────────────────────────────
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    report = classification_report(y_test, y_pred, target_names=le.classes_, zero_division=0)

    print(f'\n📊  Test Accuracy: {accuracy * 100:.2f}%')
    print(f'\n{report}')

    # ── Cross-validation ─────────────────────────────────────
    print('🔄  5-fold Cross-Validation...')
    cv_scores = cross_val_score(model, X, y, cv=5, scoring='accuracy', n_jobs=-1)
    print(f'   CV Scores: {cv_scores}')
    print(f'   CV Mean:   {cv_scores.mean() * 100:.2f}% ± {cv_scores.std() * 100:.2f}%')

    return model, accuracy, report, cv_scores, X_test, y_test


def get_feature_importance(model, symptom_columns, top_n=20):
    """Extract top N most important features."""
    importances = model.feature_importances_
    indices = np.argsort(importances)[::-1][:top_n]

    print(f'\n🏆  Top {top_n} Most Important Symptoms:')
    top_features = []
    for i, idx in enumerate(indices):
        print(f'   {i+1:2d}. {symptom_columns[idx]:35s} — {importances[idx]:.4f}')
        top_features.append({
            'rank': i + 1,
            'symptom': symptom_columns[idx],
            'importance': round(float(importances[idx]), 4),
        })

    return top_features


def save_artifacts(model, symptom_columns, le, accuracy, report, cv_scores, top_features):
    """Save model and metadata to disk."""
    print(f'\n💾  Saving to {MODEL_DIR}/ ...')

    joblib.dump(model, os.path.join(MODEL_DIR, 'mrdr_model.joblib'))
    joblib.dump(symptom_columns, os.path.join(MODEL_DIR, 'symptom_columns.joblib'))
    joblib.dump(le, os.path.join(MODEL_DIR, 'label_encoder.joblib'))

    # Save human-readable report
    report_text = (
        f'Mr.Dr. ML Training Report\n'
        f'{"=" * 50}\n'
        f'Date: {time.strftime("%Y-%m-%d %H:%M:%S")}\n'
        f'Model: RandomForestClassifier (200 trees, max_depth=20)\n'
        f'Test Accuracy: {accuracy * 100:.2f}%\n'
        f'CV Mean Accuracy: {cv_scores.mean() * 100:.2f}% ± {cv_scores.std() * 100:.2f}%\n'
        f'{"=" * 50}\n\n'
        f'Classification Report:\n{report}\n'
    )

    with open(os.path.join(MODEL_DIR, 'training_report.txt'), 'w') as f:
        f.write(report_text)

    # Save metadata as JSON for the Flask server
    metadata = {
        'model_type': 'RandomForestClassifier',
        'n_estimators': 200,
        'n_features': len(symptom_columns),
        'n_classes': len(le.classes_),
        'classes': list(le.classes_),
        'accuracy': round(accuracy, 4),
        'cv_mean': round(float(cv_scores.mean()), 4),
        'cv_std': round(float(cv_scores.std()), 4),
        'trained_at': time.strftime('%Y-%m-%d %H:%M:%S'),
        'top_features': top_features,
    }

    with open(os.path.join(MODEL_DIR, 'model_metadata.json'), 'w') as f:
        json.dump(metadata, f, indent=2)

    print('   ✅ mrdr_model.joblib')
    print('   ✅ symptom_columns.joblib')
    print('   ✅ label_encoder.joblib')
    print('   ✅ training_report.txt')
    print('   ✅ model_metadata.json')


def main():
    print('=' * 60)
    print('   Mr.Dr. — ML Model Training Pipeline')
    print('=' * 60)

    df = load_dataset()
    X, y, symptom_columns, le = preprocess(df)
    model, accuracy, report, cv_scores, X_test, y_test = train(X, y, le)
    top_features = get_feature_importance(model, symptom_columns)
    save_artifacts(model, symptom_columns, le, accuracy, report, cv_scores, top_features)

    print(f'\n🎉  Training complete! Model accuracy: {accuracy * 100:.2f}%')
    print(f'   Model saved to: {MODEL_DIR}/')
    print(f'   Start the Flask server:  python app.py')


if __name__ == '__main__':
    main()
