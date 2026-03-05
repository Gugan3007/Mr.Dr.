/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — User Model
 * ──────────────────────────────────────────────────────────────
 *
 * Fields
 * ------
 *  name      : String   — Full name, 2-50 chars
 *  email     : String   — Unique, validated via regex
 *  password  : String   — Min 6 chars, auto-hashed on save
 *  age       : Number   — 1–120
 *  gender    : String   — Enum: Male | Female | Other
 *
 * Features
 * --------
 *  • pre('save') hook hashes password with bcryptjs (10 rounds)
 *  • Instance method comparePassword() for login
 *  • Instance method generateToken() for JWT
 *  • toJSON transform strips password from API responses
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ── Email Regex ─────────────────────────────────────────────
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// ── Schema ──────────────────────────────────────────────────
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_REGEX, 'Please enter a valid email address'],
      index: true,
    },

    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Never returned in queries by default
    },

    age: {
      type: Number,
      min: [1, 'Age must be at least 1'],
      max: [120, 'Age cannot exceed 120'],
    },

    gender: {
      type: String,
      enum: {
        values: ['Male', 'Female', 'Other'],
        message: '{VALUE} is not a valid gender option',
      },
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

// ── Pre-Save Hook: Hash Password ────────────────────────────
userSchema.pre('save', async function (next) {
  // Only hash if password field was modified (not on profile updates)
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// ── Instance Method: Compare Password ───────────────────────
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// ── Instance Method: Generate JWT ───────────────────────────
userSchema.methods.generateToken = function () {
  return jwt.sign(
    { id: this._id, email: this.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// ── toJSON Transform: Strip password ────────────────────────
userSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);
