/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Gemini Chat Controller
 * ──────────────────────────────────────────────────────────────
 * Handles conversational AI Doctor Assistant responses.
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.warn('⚠️  GEMINI_API_KEY missing. Chat endpoint will fail until set.');
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY || '');

const systemInstruction = `You are MyDr AI, an empathetic, highly professional medical assistant.
Your role is to provide health-related information, explain medical terms, and help users understand their ML predictions.
You are NOT a licensed doctor and must NEVER claim to diagnose or replace medical professionals.
You must NEVER prescribe medication dosages (e.g., "take 500mg of amoxicillin").
Always maintain a calm, respectful, and clinically professional tone.
Always end medical advice with a short disclaimer reminding the user to consult a qualified doctor for official diagnosis and treatment.`;

const PRIMARY_MODEL = 'gemini-2.5-flash';
const FALLBACK_MODEL = 'gemini-2.0-flash';

const getModel = (modelName) =>
  genAI.getGenerativeModel({
    model: modelName,
    systemInstruction,
  });

const DISCLAIMER =
  'Disclaimer: I am an AI assistant and not a licensed doctor. Please consult a qualified healthcare professional for official diagnosis and treatment.';

const normalizeHistory = (history = []) => {
  if (!Array.isArray(history)) return [];

  const mapped = history
    .filter((msg) => msg && msg.role && msg.content)
    .map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(msg.content) }],
    }));

  // Gemini requires the first history message to be from 'user'.
  // Drop any leading 'model' entries (e.g. the initial welcome message).
  while (mapped.length > 0 && mapped[0].role === 'model') {
    mapped.shift();
  }

  return mapped;
};

const handleUserChat = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Message is required and must be a string.',
      });
    }

    const normalizedHistory = normalizeHistory(history);

    const sendWithModel = async (modelName) => {
      const chat = getModel(modelName).startChat({
        history: normalizedHistory,
      });
      const result = await chat.sendMessage(message);
      return result.response.text();
    };

    let responseText;

    const retryWithBackoff = async (modelName, retries = 2) => {
      let attempt = 0;
      while (attempt <= retries) {
        try {
          return await sendWithModel(modelName);
        } catch (err) {
          const errMsg = err?.message || '';
          const isHighDemand =
            errMsg.includes('503') ||
            errMsg.toLowerCase().includes('high demand');

          if (!isHighDemand || attempt === retries) {
            throw err;
          }

          const delayMs = 500 * Math.pow(2, attempt);
          await new Promise((r) => setTimeout(r, delayMs));
          attempt += 1;
        }
      }
      return null;
    };

    try {
      responseText = await retryWithBackoff(PRIMARY_MODEL, 2);
    } catch (primaryError) {
      const primaryMessage = primaryError?.message || '';
      const isHighDemand =
        primaryMessage.includes('503') ||
        primaryMessage.toLowerCase().includes('high demand');

      if (!isHighDemand) {
        throw primaryError;
      }

      console.warn(
        `⚠️  ${PRIMARY_MODEL} is busy. Falling back to ${FALLBACK_MODEL}.`
      );
      responseText = await retryWithBackoff(FALLBACK_MODEL, 1);
    }

    const finalText = responseText.includes('Disclaimer:')
      ? responseText
      : `${responseText}\n\n${DISCLAIMER}`;

    return res.status(200).json({
      success: true,
      data: {
        reply: finalText,
      },
    });
  } catch (error) {
    const message = error?.message || '';
    console.error('Gemini chat error:', {
      message,
      status: error?.status,
      code: error?.code,
    });

    if (message.includes('429') || message.toLowerCase().includes('quota')) {
      return res.status(429).json({
        success: false,
        message:
          'The AI Doctor Assistant has reached its usage limit for now. Please try again later.',
      });
    }

    if (message.includes('503') || message.toLowerCase().includes('high demand')) {
      return res.status(503).json({
        success: false,
        message:
          'The AI Doctor Assistant is experiencing high demand. Please try again shortly.',
      });
    }

    return res.status(500).json({
      success: false,
      message:
        'The AI Doctor Assistant is currently unavailable. Please try again in a moment.',
    });
  }
};

module.exports = { handleUserChat };
