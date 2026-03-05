/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Prediction Routes
 * ──────────────────────────────────────────────────────────────
 *
 *  POST /api/predictions           — Generate AI prediction
 *  GET  /api/predictions           — User's prediction history
 *  GET  /api/predictions/ml-status — Check ML service health
 *  GET  /api/predictions/:id       — Get single prediction
 *
 * All routes are protected (JWT required).
 * Business logic lives in controllers/predictionController.js.
 */

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');
const medicalDisclaimer = require('../middleware/medicalDisclaimer');
const {
  generatePrediction,
  getPredictions,
  getPredictionById,
  checkMLStatus,
} = require('../controllers/predictionController');

// ── All routes require authentication ───────────────────────
router.use(protect);

// ── Validation rules for POST /predictions ──────────────────
const predictionValidation = [
  body('symptoms_input')
    .isArray({ min: 1 })
    .withMessage('At least one symptom is required'),
  body('demographics.height')
    .isFloat({ min: 50, max: 300 })
    .withMessage('Height must be 50-300 cm'),
  body('demographics.weight')
    .isFloat({ min: 10, max: 500 })
    .withMessage('Weight must be 10-500 kg'),
  body('demographics.temperature')
    .isFloat({ min: 95, max: 108 })
    .withMessage('Temperature must be 95-108°F'),
];

// ── Route definitions ───────────────────────────────────────
router.post('/', predictionValidation, validate, medicalDisclaimer, generatePrediction);
router.get('/', getPredictions);
router.get('/ml-status', checkMLStatus);
router.get('/:id', getPredictionById);

module.exports = router;
