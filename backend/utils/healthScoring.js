/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Health Scoring Utilities
 * ──────────────────────────────────────────────────────────────
 *
 *  calculateBMI(heightCm, weightKg)
 *     → { value, category, color }
 *
 *  calculateRiskScore(confidenceScore, age, symptoms)
 *     → { score (0-100), level, flags[], color }
 *
 *  getHealthSummary(demographics, symptoms, prediction)
 *     → Unified health summary object for frontend dashboard
 *
 * Author: Mr.Dr. by GS
 */

// ── Red-flag symptoms that automatically elevate risk ───────
const RED_FLAG_SYMPTOMS = [
  'chest_pain',
  'chest pain',
  'breathlessness',
  'loss_of_balance',
  'loss of balance',
  'slurred_speech',
  'slurred speech',
  'weakness_of_one_body_side',
  'weakness of one body side',
  'altered_sensorium',
  'coma',
  'stomach_bleeding',
  'fast_heart_rate',
  'fast heart rate',
  'acute_liver_failure',
  'blood_in_sputum',
  'palpitations',
];

// ── Chronic conditions that affect scoring ──────────────────
const CHRONIC_CONDITIONS = [
  'diabetes',
  'hypertension',
  'heart disease',
  'asthma',
  'cancer',
  'kidney disease',
  'liver disease',
  'hiv',
  'aids',
  'tuberculosis',
];

// ─────────────────────────────────────────────────────────────
// calculateBMI
// ─────────────────────────────────────────────────────────────
/**
 * @param {number} heightCm — Patient height in centimetres
 * @param {number} weightKg — Patient weight in kilograms
 * @returns {{ value: number, category: string, color: string }}
 */
function calculateBMI(heightCm, weightKg) {
  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
    return { value: null, category: 'Unknown', color: 'gray' };
  }

  const heightM = heightCm / 100;
  const bmi = +(weightKg / (heightM * heightM)).toFixed(1);

  let category, color;

  if (bmi < 16) {
    category = 'Severely Underweight';
    color = 'red';
  } else if (bmi < 18.5) {
    category = 'Underweight';
    color = 'amber';
  } else if (bmi < 25) {
    category = 'Normal';
    color = 'emerald';
  } else if (bmi < 30) {
    category = 'Overweight';
    color = 'amber';
  } else if (bmi < 35) {
    category = 'Obese (Class I)';
    color = 'orange';
  } else if (bmi < 40) {
    category = 'Obese (Class II)';
    color = 'red';
  } else {
    category = 'Obese (Class III)';
    color = 'red';
  }

  return { value: bmi, category, color };
}

// ─────────────────────────────────────────────────────────────
// calculateRiskScore
// ─────────────────────────────────────────────────────────────
/**
 * Computes a 0-100 composite risk score from multiple factors.
 *
 * @param {number}   confidenceScore — ML confidence (0-100)
 * @param {number}   age             — Patient age
 * @param {string[]} symptoms        — Array of symptom strings
 * @param {object}   [options]
 * @param {number}   [options.temperature]     — Body temp (°F)
 * @param {number}   [options.bmiValue]        — Calculated BMI
 * @param {string[]} [options.existingConditions] — Chronic illnesses
 * @returns {{ score: number, level: string, flags: string[], color: string }}
 */
function calculateRiskScore(confidenceScore, age, symptoms, options = {}) {
  const { temperature, bmiValue, existingConditions = [] } = options;
  const flags = [];
  let score = 0;

  // ── Factor 1: Confidence inverse (low confidence = higher risk of misdiagnosis)
  if (confidenceScore < 50) {
    score += 15;
    flags.push('Low ML confidence — prediction may be unreliable');
  } else if (confidenceScore < 70) {
    score += 8;
    flags.push('Moderate ML confidence — consider follow-up');
  }

  // ── Factor 2: Age risk
  if (age > 65) {
    score += 15;
    flags.push('Patient age > 65 — higher vulnerability');
  } else if (age > 50) {
    score += 8;
    flags.push('Patient age > 50 — moderate age risk');
  } else if (age < 5) {
    score += 12;
    flags.push('Pediatric patient — consult pediatrician');
  } else if (age < 12) {
    score += 6;
    flags.push('Child patient — dosage adjustments needed');
  }

  // ── Factor 3: Red-flag symptom detection
  const detectedRedFlags = symptoms.filter((s) =>
    RED_FLAG_SYMPTOMS.includes(s.toLowerCase())
  );

  if (detectedRedFlags.length > 0) {
    score += Math.min(detectedRedFlags.length * 12, 35); // cap at 35
    flags.push(
      `Red-flag symptom(s): ${detectedRedFlags.join(', ')} — seek immediate care`
    );
  }

  // ── Factor 4: Symptom count
  if (symptoms.length > 8) {
    score += 10;
    flags.push('High symptom count (>8) — complex presentation');
  } else if (symptoms.length > 5) {
    score += 5;
    flags.push('Multiple symptoms — consider thorough examination');
  }

  // ── Factor 5: Temperature (if provided, in °F)
  if (temperature) {
    if (temperature >= 103) {
      score += 12;
      flags.push('High fever (≥103°F) — monitor closely');
    } else if (temperature >= 100.4) {
      score += 5;
      flags.push('Fever detected (≥100.4°F)');
    } else if (temperature < 95) {
      score += 10;
      flags.push('Hypothermia risk (< 95°F)');
    }
  }

  // ── Factor 6: BMI extremes
  if (bmiValue) {
    if (bmiValue > 35) {
      score += 8;
      flags.push('Severe obesity (BMI > 35) — complication risk');
    } else if (bmiValue < 16) {
      score += 8;
      flags.push('Severe underweight (BMI < 16) — malnutrition risk');
    }
  }

  // ── Factor 7: Existing chronic conditions
  const chronicMatches = existingConditions.filter((c) =>
    CHRONIC_CONDITIONS.some((cc) => c.toLowerCase().includes(cc))
  );

  if (chronicMatches.length > 0) {
    score += Math.min(chronicMatches.length * 7, 20); // cap at 20
    flags.push(
      `Pre-existing condition(s): ${chronicMatches.join(', ')}`
    );
  }

  // ── Clamp to 0-100 range
  score = Math.min(Math.max(Math.round(score), 0), 100);

  // ── Determine risk level
  let level, color;
  if (score >= 70) {
    level = 'Critical';
    color = 'red';
  } else if (score >= 45) {
    level = 'High';
    color = 'orange';
  } else if (score >= 25) {
    level = 'Moderate';
    color = 'amber';
  } else {
    level = 'Low';
    color = 'emerald';
  }

  return { score, level, flags, color };
}

// ─────────────────────────────────────────────────────────────
// getHealthSummary — Unified dashboard helper
// ─────────────────────────────────────────────────────────────
/**
 * Aggregates BMI + risk score into a single object the frontend
 * can render directly on the Results dashboard.
 */
function getHealthSummary(demographics, symptoms, prediction) {
  const bmi = calculateBMI(demographics.height, demographics.weight);

  const existingConditions = demographics.existingConditions
    ? demographics.existingConditions
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const risk = calculateRiskScore(
    prediction.confidence_score,
    demographics.age || 30,
    symptoms,
    {
      temperature: demographics.temperature,
      bmiValue: bmi.value,
      existingConditions,
    }
  );

  return {
    bmi,
    riskAssessment: risk,
    overallHealth:
      risk.score >= 45
        ? 'Needs Attention'
        : bmi.category === 'Normal' && risk.level === 'Low'
        ? 'Good'
        : 'Fair',
  };
}

module.exports = {
  calculateBMI,
  calculateRiskScore,
  getHealthSummary,
  RED_FLAG_SYMPTOMS,
  CHRONIC_CONDITIONS,
};
