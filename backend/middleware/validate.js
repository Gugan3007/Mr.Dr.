/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Validation Middleware
 * ──────────────────────────────────────────────────────────────
 *
 * Runs express-validator checks and returns 400 if any fail.
 * Used between route validation rules and the controller.
 *
 *   router.post('/', [validationRules], validate, controller);
 */

const { validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
        value: e.value,
      })),
    });
  }

  next();
};

module.exports = validate;
