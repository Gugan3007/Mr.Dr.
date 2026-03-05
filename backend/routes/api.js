/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — API Routes
 * ──────────────────────────────────────────────────────────────
 * POST /api/chat — AI Doctor Assistant
 */

const express = require('express');
const router = express.Router();
const { handleUserChat } = require('../controllers/chatController');

router.post('/chat', handleUserChat);

module.exports = router;
