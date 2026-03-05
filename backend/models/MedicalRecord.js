/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Medical Record Model
 * ──────────────────────────────────────────────────────────────
 *
 * Stores a patient's physical / clinical measurements and
 * pre-existing medical history. One user can have many records
 * (e.g. one per visit / assessment).
 *
 * Fields
 * ------
 *  userId          : ObjectId  — Reference to User
 *  height          : Number    — cm (50–300)
 *  weight          : Number    — kg (10–500)
 *  temperature     : Number    — °F (95–108)
 *  bloodPressure   : String    — e.g. "120/80"
 *  bmi             : Number    — Auto-calculated virtual or stored
 *  medicalHistory  : [String]  — e.g. ['Diabetes', 'Asthma']
 *
 * Options
 * -------
 *  timestamps: true  →  createdAt, updatedAt
 */

const mongoose = require('mongoose');

// ── Blood-Pressure Format Regex (e.g. 120/80) ──────────────
const BP_REGEX = /^\d{2,3}\/\d{2,3}$/;

// ── Schema ──────────────────────────────────────────────────
const medicalRecordSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },

    height: {
      type: Number,
      required: [true, 'Height is required'],
      min: [50, 'Height must be at least 50 cm'],
      max: [300, 'Height cannot exceed 300 cm'],
    },

    weight: {
      type: Number,
      required: [true, 'Weight is required'],
      min: [10, 'Weight must be at least 10 kg'],
      max: [500, 'Weight cannot exceed 500 kg'],
    },

    temperature: {
      type: Number,
      required: [true, 'Temperature is required'],
      min: [95, 'Temperature must be at least 95°F'],
      max: [108, 'Temperature cannot exceed 108°F'],
    },

    bloodPressure: {
      type: String,
      trim: true,
      match: [BP_REGEX, 'Blood pressure must be in format "120/80"'],
      default: null,
    },

    bmi: {
      type: Number,
      min: [5, 'BMI seems too low'],
      max: [100, 'BMI seems too high'],
    },

    medicalHistory: {
      type: [String],
      default: [],
      validate: {
        validator: function (arr) {
          // Each entry must be a non-empty trimmed string
          return arr.every((item) => typeof item === 'string' && item.trim().length > 0);
        },
        message: 'Each medical history entry must be a non-empty string',
      },
    },
  },
  {
    timestamps: true,
  }
);

// ── Pre-Save Hook: Auto-Calculate BMI ───────────────────────
medicalRecordSchema.pre('save', function (next) {
  if (this.height && this.weight) {
    const heightInMeters = this.height / 100;
    this.bmi = parseFloat((this.weight / (heightInMeters * heightInMeters)).toFixed(1));
  }
  next();
});

// ── toJSON Transform ────────────────────────────────────────
medicalRecordSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
