/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Prediction History Model
 * ──────────────────────────────────────────────────────────────
 *
 * Stores each AI diagnostic prediction made for a user,
 * including the symptom inputs, ML output, and recommended
 * action plan.
 *
 * Fields
 * ------
 *  userId              : ObjectId   — Reference to User
 *  symptoms_input      : [String]   — e.g. ['Headache', 'Fever']
 *  predicted_disease   : String     — ML prediction label
 *  confidence_score    : Number     — 0–100 (percentage)
 *  suggested_medicines : [String]   — OTC / dataset-driven
 *  recovery_tips       : [String]   — Lifestyle recommendations
 *  risk_level          : String     — Enum: Low | Moderate | High
 *
 * Options
 * -------
 *  timestamps: true  →  createdAt, updatedAt
 */

const mongoose = require('mongoose');

// ── Schema ──────────────────────────────────────────────────
const predictionHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },

    symptoms_input: {
      type: [String],
      required: [true, 'At least one symptom is required'],
      validate: {
        validator: function (arr) {
          return arr.length > 0 && arr.every((s) => typeof s === 'string' && s.trim().length > 0);
        },
        message: 'symptoms_input must contain at least one non-empty symptom',
      },
    },

    predicted_disease: {
      type: String,
      required: [true, 'Predicted disease is required'],
      trim: true,
    },

    confidence_score: {
      type: Number,
      required: [true, 'Confidence score is required'],
      min: [0, 'Confidence score cannot be less than 0'],
      max: [100, 'Confidence score cannot exceed 100'],
    },

    suggested_medicines: {
      type: [String],
      default: [],
    },

    recovery_tips: {
      type: [String],
      default: [],
    },

    risk_level: {
      type: String,
      required: [true, 'Risk level is required'],
      enum: {
        values: ['Low', 'Moderate', 'High'],
        message: '{VALUE} is not a valid risk level. Must be Low, Moderate, or High.',
      },
    },
  },
  {
    timestamps: true,
  }
);

// ── Index: fast lookups by user + date ──────────────────────
predictionHistorySchema.index({ userId: 1, createdAt: -1 });

// ── toJSON Transform ────────────────────────────────────────
predictionHistorySchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('PredictionHistory', predictionHistorySchema);
