/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Medical Records Routes
 * ──────────────────────────────────────────────────────────────
 *
 *  POST /api/medical-records       — Create a medical record
 *  GET  /api/medical-records       — Get all records for user
 *  GET  /api/medical-records/:id   — Get single record
 */

const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const MedicalRecord = require('../models/MedicalRecord');
const protect = require('../middleware/auth');

// All routes require authentication
router.use(protect);

// ─────────────────────────────────────────────────────────────
// POST /api/medical-records
// ─────────────────────────────────────────────────────────────
router.post(
  '/',
  [
    body('height').isFloat({ min: 50, max: 300 }).withMessage('Height must be 50-300 cm'),
    body('weight').isFloat({ min: 10, max: 500 }).withMessage('Weight must be 10-500 kg'),
    body('temperature').isFloat({ min: 95, max: 108 }).withMessage('Temperature must be 95-108°F'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
        });
      }

      const record = await MedicalRecord.create({
        userId: req.user.id,
        ...req.body,
      });

      res.status(201).json({
        success: true,
        message: 'Medical record created',
        data: record,
      });
    } catch (error) {
      console.error('Create medical record error:', error.message);
      res.status(500).json({
        success: false,
        message: 'Server error creating medical record',
      });
    }
  }
);

// ─────────────────────────────────────────────────────────────
// GET /api/medical-records
// ─────────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const records = await MedicalRecord.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    console.error('Get medical records error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching medical records',
    });
  }
});

// ─────────────────────────────────────────────────────────────
// GET /api/medical-records/:id
// ─────────────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const record = await MedicalRecord.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Medical record not found',
      });
    }

    res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    console.error('Get medical record error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching medical record',
    });
  }
});

module.exports = router;
