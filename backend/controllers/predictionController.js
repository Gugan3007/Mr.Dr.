/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Prediction Controller
 * ──────────────────────────────────────────────────────────────
 *
 * Enterprise-grade controller for AI diagnostic predictions.
 *
 *  generatePrediction   — POST  Forward symptoms → Flask ML API
 *                               → enrich with disease dictionary
 *                               → save to MongoDB → return to client
 *
 *  getPredictions       — GET   Fetch user's prediction history
 *  getPredictionById    — GET   Fetch single prediction by ID
 *
 * ML Flow:
 *  React Frontend → Express Controller → Python Flask (:5000/predict)
 *                                      ↓ response
 *                           Disease Dictionary enrichment
 *                                      ↓
 *                           MongoDB PredictionHistory.create()
 *                                      ↓
 *                           JSON response → Frontend Dashboard
 *
 * Author: Mr.Dr. by GS
 */

const axios = require('axios');
const PredictionHistory = require('../models/PredictionHistory');
const MedicalRecord = require('../models/MedicalRecord');
const { lookupDisease } = require('../data/diseaseDictionary');
const { calculateBMI, calculateRiskScore, getHealthSummary } = require('../utils/healthScoring');

// ── Configuration ───────────────────────────────────────────
const ML_API_URL = process.env.ML_API_URL || 'http://localhost:5002/predict';
const ML_TIMEOUT = parseInt(process.env.ML_TIMEOUT, 10) || 15000; // 15s

// ─────────────────────────────────────────────────────────────
// POST /api/predictions — Generate AI Prediction
// ─────────────────────────────────────────────────────────────
const generatePrediction = async (req, res) => {
  try {
    const { symptoms_input, demographics, medicalHistory } = req.body;

    // ── 1. Persist medical record ─────────────────────────────
    const medicalRecord = await MedicalRecord.create({
      userId: req.user.id,
      height: demographics.height,
      weight: demographics.weight,
      temperature: demographics.temperature,
      bloodPressure: demographics.bloodPressure || null,
      medicalHistory: medicalHistory?.existingConditions
        ? medicalHistory.existingConditions
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
    });

    // ── 2. Call Python ML API ─────────────────────────────────
    let mlResponse;
    let mlAvailable = true;

    try {
      const { data } = await axios.post(
        ML_API_URL,
        { symptoms: symptoms_input },
        {
          timeout: ML_TIMEOUT,
          headers: { 'Content-Type': 'application/json' },
        }
      );

      mlResponse = {
        predicted_disease: data.predicted_disease || data.disease || data.prediction,
        confidence_score: data.confidence_score ?? data.confidence ?? 0,
        risk_level: data.risk_level || null, // ML may or may not return this
      };

      console.log(`✅  ML API response: ${mlResponse.predicted_disease} (${mlResponse.confidence_score}%)`);
    } catch (mlError) {
      mlAvailable = false;

      // Distinguish between connection errors and ML errors
      if (mlError.code === 'ECONNREFUSED' || mlError.code === 'ECONNABORTED' || mlError.code === 'ENOTFOUND') {
        console.warn('⚠️  ML API is unreachable — using fallback prediction engine');
      } else if (mlError.response) {
        console.warn(`⚠️  ML API returned ${mlError.response.status}: ${mlError.response.data?.message || 'Unknown error'}`);
      } else {
        console.warn('⚠️  ML API error:', mlError.message);
      }
    }

    // ── 3. Fallback: internal symptom-based prediction ────────
    if (!mlAvailable || !mlResponse?.predicted_disease) {
      mlResponse = fallbackPrediction(symptoms_input);
      console.log(`🔄  Fallback prediction: ${mlResponse.predicted_disease}`);
    }

    // ── 4. Enrich with disease dictionary ─────────────────────
    const diseaseInfo = lookupDisease(mlResponse.predicted_disease);

    const enrichedPrediction = {
      predicted_disease: mlResponse.predicted_disease,
      confidence_score: mlResponse.confidence_score,
      risk_level: mlResponse.risk_level || diseaseInfo.risk_level,
      suggested_medicines: diseaseInfo.suggested_medicines,
      recovery_tips: diseaseInfo.recovery_tips,
    };

    // ── 4b. Health scoring ────────────────────────────────────
    const bmi = calculateBMI(demographics.height, demographics.weight);

    const existingConditions = medicalHistory?.existingConditions
      ? medicalHistory.existingConditions
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    const riskAssessment = calculateRiskScore(
      mlResponse.confidence_score,
      demographics.age || 30,
      symptoms_input,
      {
        temperature: demographics.temperature,
        bmiValue: bmi.value,
        existingConditions,
      }
    );

    // Override risk_level if scoring engine rates it higher
    const riskPriority = { Low: 1, Moderate: 2, High: 3, Critical: 4 };
    if (
      (riskPriority[riskAssessment.level] || 0) >
      (riskPriority[enrichedPrediction.risk_level] || 0)
    ) {
      enrichedPrediction.risk_level = riskAssessment.level;
    }

    // Add BMI-specific tip if overweight
    if (bmi.value && bmi.value > 30) {
      enrichedPrediction.recovery_tips = [
        ...enrichedPrediction.recovery_tips,
        'Consider a balanced diet and regular exercise to manage weight (BMI > 30)',
      ];
    }

    // ── 5. Save to PredictionHistory ──────────────────────────
    const predictionRecord = await PredictionHistory.create({
      userId: req.user.id,
      symptoms_input,
      ...enrichedPrediction,
    });

    // ── 6. Return response to frontend ────────────────────────
    res.status(201).json({
      success: true,
      message: 'Assessment complete',
      mlServiceUsed: mlAvailable,
      data: {
        prediction: predictionRecord.toJSON(),
        medicalRecord: medicalRecord.toJSON(),
        healthScoring: {
          bmi,
          riskAssessment,
        },
      },
    });
  } catch (error) {
    console.error('❌  Prediction Controller Error:', error.message);

    // Handle specific MongoDB validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error processing assessment',
      ...(process.env.NODE_ENV === 'development' && { error: error.message }),
    });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/predictions — User's prediction history
// ─────────────────────────────────────────────────────────────
const getPredictions = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    const [predictions, total] = await Promise.all([
      PredictionHistory.find({ userId: req.user.id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      PredictionHistory.countDocuments({ userId: req.user.id }),
    ]);

    res.status(200).json({
      success: true,
      count: predictions.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: predictions,
    });
  } catch (error) {
    console.error('Get predictions error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching predictions',
    });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/predictions/:id — Single prediction
// ─────────────────────────────────────────────────────────────
const getPredictionById = async (req, res) => {
  try {
    const prediction = await PredictionHistory.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!prediction) {
      return res.status(404).json({
        success: false,
        message: 'Prediction record not found',
      });
    }

    res.status(200).json({
      success: true,
      data: prediction,
    });
  } catch (error) {
    console.error('Get prediction error:', error.message);

    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid prediction ID format',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error fetching prediction',
    });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/predictions/ml-status — Check ML API health
// ─────────────────────────────────────────────────────────────
const checkMLStatus = async (_req, res) => {
  try {
    const response = await axios.get(
      ML_API_URL.replace('/predict', '/health'),
      { timeout: 5000 }
    );

    res.status(200).json({
      success: true,
      mlService: 'online',
      details: response.data,
    });
  } catch (error) {
    res.status(200).json({
      success: true,
      mlService: 'offline',
      message: 'ML service is unavailable. Fallback prediction engine is active.',
      fallbackActive: true,
    });
  }
};

// ─────────────────────────────────────────────────────────────
// Fallback Prediction Engine
// ─────────────────────────────────────────────────────────────
// Used when the Python ML API is unreachable. Provides basic
// symptom→disease mapping so the platform remains functional.
function fallbackPrediction(symptoms) {
  const s = symptoms.map((sym) => sym.toLowerCase());

  // Ordered from most specific to least specific
  const rules = [
    {
      match: (s) => s.some((x) => x.includes('chest pain') || x.includes('breathlessness')),
      disease: 'Respiratory Concern',
      confidence: 65,
      risk: 'High',
    },
    {
      match: (s) => s.some((x) => x.includes('itching') || x.includes('skin rash')) && s.some((x) => x.includes('patches')),
      disease: 'Fungal infection',
      confidence: 78,
      risk: 'Low',
    },
    {
      match: (s) => s.some((x) => x.includes('itching') || x.includes('sneezing') || x.includes('watery eyes')),
      disease: 'Allergy',
      confidence: 76,
      risk: 'Low',
    },
    {
      match: (s) => s.some((x) => x.includes('acidity') || x.includes('heartburn') || x.includes('chest burn')),
      disease: 'GERD',
      confidence: 80,
      risk: 'Moderate',
    },
    {
      match: (s) => s.some((x) => x.includes('yellowing') || x.includes('jaundice') || x.includes('yellow skin')),
      disease: 'Jaundice',
      confidence: 74,
      risk: 'High',
    },
    {
      match: (s) =>
        s.some((x) => x.includes('fever') || x.includes('high fever')) &&
        s.some((x) => x.includes('headache') || x.includes('muscle pain') || x.includes('body ache')),
      disease: 'Viral Fever',
      confidence: 87.5,
      risk: 'Moderate',
    },
    {
      match: (s) => s.some((x) => x.includes('headache') || x.includes('migraine') || x.includes('visual aura')),
      disease: 'Migraine',
      confidence: 72,
      risk: 'Moderate',
    },
    {
      match: (s) => s.some((x) => x.includes('cough') || x.includes('phlegm') || x.includes('sore throat')),
      disease: 'Upper Respiratory Infection',
      confidence: 80,
      risk: 'Low',
    },
    {
      match: (s) => s.some((x) => x.includes('joint pain') || x.includes('swelling joints') || x.includes('stiffness')),
      disease: 'Arthritis',
      confidence: 68,
      risk: 'Moderate',
    },
    {
      match: (s) => s.some((x) => x.includes('vomiting') || x.includes('diarrhea') || x.includes('nausea')),
      disease: 'Gastroenteritis',
      confidence: 75,
      risk: 'Moderate',
    },
    {
      match: (s) => s.some((x) => x.includes('frequent urination') || x.includes('burning urination')),
      disease: 'Urinary Tract Infection',
      confidence: 77,
      risk: 'Moderate',
    },
    {
      match: (s) => s.some((x) => x.includes('fever')),
      disease: 'Mild Viral Infection',
      confidence: 72,
      risk: 'Low',
    },
  ];

  for (const rule of rules) {
    if (rule.match(s)) {
      return {
        predicted_disease: rule.disease,
        confidence_score: rule.confidence,
        risk_level: rule.risk,
      };
    }
  }

  // Ultimate fallback
  return {
    predicted_disease: 'Common Cold',
    confidence_score: 70,
    risk_level: 'Low',
  };
}

module.exports = {
  generatePrediction,
  getPredictions,
  getPredictionById,
  checkMLStatus,
};
