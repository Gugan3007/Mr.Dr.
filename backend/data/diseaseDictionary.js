/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. — Disease Dictionary
 * ──────────────────────────────────────────────────────────────
 *
 * Maps ML-predicted disease labels to:
 *   • suggested_medicines  — OTC / first-line medications
 *   • recovery_tips        — Lifestyle & self-care guidance
 *   • risk_level           — Default severity (Low | Moderate | High)
 *
 * ⚠  DISCLAIMER: This data is for educational demonstration
 *    only and does NOT constitute medical advice.
 *
 * The dictionary is used by the prediction controller to enrich
 * ML responses before storing them in PredictionHistory.
 */

const diseaseDictionary = {
  // ── Common Infections ──────────────────────────────────────
  'Fungal infection': {
    suggested_medicines: [
      'Clotrimazole topical cream (apply twice daily)',
      'Fluconazole 150mg (single oral dose)',
      'Ketoconazole shampoo (for scalp infections)',
      'Terbinafine cream (for athlete\'s foot)',
    ],
    recovery_tips: [
      'Keep the affected area clean and dry at all times',
      'Wear loose-fitting, breathable cotton clothing',
      'Avoid sharing towels, clothes, or personal items',
      'Complete the full course of antifungal treatment',
      'Apply antifungal powder to prevent recurrence',
    ],
    risk_level: 'Low',
  },

  'Allergy': {
    suggested_medicines: [
      'Cetirizine 10mg (once daily)',
      'Loratadine 10mg (non-drowsy, once daily)',
      'Fexofenadine 180mg (for severe symptoms)',
      'Hydrocortisone cream 1% (for skin reactions)',
    ],
    recovery_tips: [
      'Identify and avoid known allergens',
      'Use air purifiers indoors during high-pollen seasons',
      'Rinse nasal passages with saline solution',
      'Keep windows closed during allergy season',
      'Wash bedding weekly in hot water',
    ],
    risk_level: 'Low',
  },

  'GERD': {
    suggested_medicines: [
      'Omeprazole 20mg (30 min before breakfast)',
      'Ranitidine 150mg (twice daily)',
      'Antacid suspension (as needed after meals)',
      'Domperidone 10mg (before meals for motility)',
    ],
    recovery_tips: [
      'Eat smaller, more frequent meals throughout the day',
      'Avoid spicy, acidic, and fatty foods',
      'Do not lie down for at least 2-3 hours after eating',
      'Elevate the head of your bed by 6-8 inches',
      'Quit smoking and limit alcohol consumption',
      'Maintain a healthy weight to reduce abdominal pressure',
    ],
    risk_level: 'Moderate',
  },

  'Viral Fever': {
    suggested_medicines: [
      'Acetaminophen 500mg (every 6 hours as needed)',
      'Ibuprofen 400mg (with food, every 8 hours)',
      'Oral rehydration solution (ORS)',
      'Vitamin C 1000mg supplements',
    ],
    recovery_tips: [
      'Rest and avoid physical exertion for at least 3-5 days',
      'Stay hydrated — drink at least 8-10 glasses of water daily',
      'Monitor temperature every 4 hours and log readings',
      'Use lukewarm sponging if fever exceeds 102°F',
      'Eat light, nutritious meals (soups, fruits, porridge)',
      'Seek medical help if fever persists beyond 3 days',
    ],
    risk_level: 'Moderate',
  },

  // ── Respiratory ────────────────────────────────────────────
  'Common Cold': {
    suggested_medicines: [
      'Acetaminophen 500mg for headache/body pain',
      'Pseudoephedrine 60mg (nasal decongestant)',
      'Throat lozenges with menthol',
      'Vitamin C 500mg (twice daily)',
    ],
    recovery_tips: [
      'Get plenty of rest — aim for 8+ hours of sleep',
      'Drink warm fluids like herbal tea, broth, and warm water',
      'Use steam inhalation to relieve congestion',
      'Gargle with warm salt water for sore throat',
      'Wash hands frequently to prevent spreading',
    ],
    risk_level: 'Low',
  },

  'Bronchial Asthma': {
    suggested_medicines: [
      'Salbutamol inhaler (2 puffs as needed)',
      'Budesonide inhaler (maintenance — twice daily)',
      'Montelukast 10mg (once daily at bedtime)',
      'Prednisolone 5mg (short course for flare-ups)',
    ],
    recovery_tips: [
      'Always carry your rescue inhaler',
      'Avoid triggers: dust, smoke, cold air, strong perfumes',
      'Practice deep breathing exercises daily',
      'Use a peak flow meter to monitor lung function',
      'Keep your home dust-free and well-ventilated',
      'Get an annual flu vaccine',
    ],
    risk_level: 'High',
  },

  'Pneumonia': {
    suggested_medicines: [
      'Amoxicillin 500mg (every 8 hours — prescription required)',
      'Azithromycin 500mg (Z-pack — prescription required)',
      'Acetaminophen for fever management',
      'Cough expectorant (Guaifenesin)',
    ],
    recovery_tips: [
      'Seek professional medical treatment immediately',
      'Complete the full antibiotic course as prescribed',
      'Rest extensively — recovery may take 1-3 weeks',
      'Stay well hydrated with warm fluids',
      'Use a humidifier to ease breathing',
      'Avoid smoking and secondhand smoke exposure',
    ],
    risk_level: 'High',
  },

  'Upper Respiratory Infection': {
    suggested_medicines: [
      'Dextromethorphan cough syrup (as directed)',
      'Throat lozenges with benzocaine',
      'Saline nasal spray',
      'Vitamin C supplements',
    ],
    recovery_tips: [
      'Avoid cold beverages and cold environments',
      'Use steam inhalation twice daily',
      'Rest your voice and stay hydrated',
      'Gargle with warm salt water 3-4 times daily',
    ],
    risk_level: 'Low',
  },

  // ── Gastrointestinal ──────────────────────────────────────
  'Peptic Ulcer Disease': {
    suggested_medicines: [
      'Pantoprazole 40mg (before breakfast)',
      'Sucralfate 1g (before meals)',
      'Antacid gel (as needed)',
      'Clarithromycin + Amoxicillin (if H. pylori positive — Rx)',
    ],
    recovery_tips: [
      'Avoid NSAIDs (ibuprofen, aspirin) as they worsen ulcers',
      'Eat regular meals — do not skip meals',
      'Avoid spicy, fried, and acidic foods',
      'Limit caffeine and alcohol consumption',
      'Manage stress through meditation or yoga',
    ],
    risk_level: 'Moderate',
  },

  'Gastroenteritis': {
    suggested_medicines: [
      'Oral rehydration solution (ORS) — frequent small sips',
      'Loperamide 2mg (for diarrhea — adults only)',
      'Ondansetron 4mg (for nausea/vomiting — Rx)',
      'Probiotics (Lactobacillus supplements)',
    ],
    recovery_tips: [
      'Stay hydrated — dehydration is the main risk',
      'Follow the BRAT diet (Bananas, Rice, Applesauce, Toast)',
      'Avoid dairy, caffeine, and fatty foods until recovered',
      'Wash hands thoroughly to prevent spreading',
      'Rest and avoid solid food until vomiting subsides',
    ],
    risk_level: 'Moderate',
  },

  'Jaundice': {
    suggested_medicines: [
      'Seek immediate medical evaluation',
      'Ursodeoxycholic acid (if prescribed)',
      'Vitamin K supplements (if clotting is affected)',
      'Liver-supportive supplements (milk thistle)',
    ],
    recovery_tips: [
      'Consult a hepatologist or gastroenterologist urgently',
      'Follow a strict low-fat, high-carbohydrate diet',
      'Avoid alcohol completely',
      'Stay well hydrated with water, coconut water, and juices',
      'Get adequate rest — avoid strenuous activity',
    ],
    risk_level: 'High',
  },

  // ── Musculoskeletal ───────────────────────────────────────
  'Arthritis': {
    suggested_medicines: [
      'Ibuprofen 400mg (with food, every 8 hours)',
      'Topical diclofenac gel (apply to affected joints)',
      'Calcium 500mg + Vitamin D3 supplements',
      'Glucosamine sulfate 1500mg daily',
    ],
    recovery_tips: [
      'Apply warm compresses to stiff joints',
      'Engage in gentle range-of-motion exercises daily',
      'Maintain a healthy body weight to reduce joint stress',
      'Swim or do water-based exercises for low-impact movement',
      'Consult a rheumatologist if symptoms persist or worsen',
    ],
    risk_level: 'Moderate',
  },

  'Cervical Spondylosis': {
    suggested_medicines: [
      'Ibuprofen 400mg (with food)',
      'Muscle relaxant (Cyclobenzaprine — Rx)',
      'Topical pain relief gel',
      'Vitamin B12 supplements',
    ],
    recovery_tips: [
      'Perform neck stretching exercises gently',
      'Use an ergonomic pillow and maintain good posture',
      'Take frequent breaks from screen/desk work',
      'Apply heat therapy for 15-20 minutes twice daily',
      'Avoid sudden neck movements and heavy lifting',
    ],
    risk_level: 'Moderate',
  },

  // ── Dermatological ────────────────────────────────────────
  'Acne': {
    suggested_medicines: [
      'Benzoyl peroxide 2.5% gel (apply at night)',
      'Adapalene 0.1% gel (retinoid — apply at night)',
      'Clindamycin 1% topical solution',
      'Salicylic acid face wash (2%)',
    ],
    recovery_tips: [
      'Wash face twice daily with a gentle cleanser',
      'Do not pick or squeeze pimples — it causes scarring',
      'Use non-comedogenic (oil-free) moisturizers and sunscreen',
      'Change pillowcases frequently',
      'Stay hydrated and maintain a balanced diet',
    ],
    risk_level: 'Low',
  },

  'Psoriasis': {
    suggested_medicines: [
      'Topical corticosteroid cream (as prescribed)',
      'Calcipotriol ointment',
      'Moisturizing emollients (apply liberally)',
      'Coal tar shampoo (for scalp psoriasis)',
    ],
    recovery_tips: [
      'Keep skin well-moisturized at all times',
      'Avoid triggers: stress, alcohol, cold weather',
      'Take lukewarm (not hot) baths with oatmeal',
      'Get moderate sunlight exposure (10-15 min daily)',
      'Consult a dermatologist for phototherapy options',
    ],
    risk_level: 'Moderate',
  },

  // ── Cardiovascular ────────────────────────────────────────
  'Hypertension': {
    suggested_medicines: [
      'Amlodipine 5mg (once daily — Rx)',
      'Losartan 50mg (once daily — Rx)',
      'Hydrochlorothiazide 12.5mg (diuretic — Rx)',
      'Low-dose aspirin 75mg (if advised by doctor)',
    ],
    recovery_tips: [
      'Monitor blood pressure daily and maintain a log',
      'Reduce sodium (salt) intake to less than 2g/day',
      'Exercise regularly — 30 min of brisk walking, 5 days/week',
      'Limit alcohol, quit smoking, and manage stress',
      'Follow the DASH diet (rich in fruits, vegetables, whole grains)',
      'Take medications consistently — do not skip doses',
    ],
    risk_level: 'High',
  },

  'Heart Attack': {
    suggested_medicines: [
      '⚠ CALL EMERGENCY SERVICES (911 / 108) IMMEDIATELY',
      'Chew one aspirin 325mg while waiting for ambulance',
      'Nitroglycerin sublingual (if previously prescribed)',
    ],
    recovery_tips: [
      'THIS IS A MEDICAL EMERGENCY — call for help immediately',
      'Do not drive yourself to the hospital',
      'Sit upright and try to stay calm',
      'Loosen any tight clothing',
      'If unconscious and trained: perform CPR',
    ],
    risk_level: 'High',
  },

  // ── Metabolic ─────────────────────────────────────────────
  'Diabetes': {
    suggested_medicines: [
      'Metformin 500mg (with meals — Rx)',
      'Glimepiride 1mg (once daily — Rx)',
      'Blood glucose monitoring strips',
      'Chromium picolinate supplements',
    ],
    recovery_tips: [
      'Monitor blood sugar levels regularly (fasting + post-meal)',
      'Follow a low-glycemic, balanced diet',
      'Exercise at least 30 minutes daily',
      'Inspect feet daily for cuts, blisters, or sores',
      'Never skip meals — maintain consistent eating times',
      'Stay hydrated and limit sugary beverages',
    ],
    risk_level: 'Moderate',
  },

  'Hypothyroidism': {
    suggested_medicines: [
      'Levothyroxine 50-100mcg (empty stomach, morning — Rx)',
      'Selenium supplements (200mcg daily)',
      'Vitamin B12 supplements',
    ],
    recovery_tips: [
      'Take thyroid medication at the same time every morning',
      'Wait 30-60 minutes before eating after taking medication',
      'Get thyroid levels (TSH, T3, T4) checked every 6-8 weeks',
      'Include iodine-rich foods (seafood, dairy, eggs)',
      'Exercise regularly to boost metabolism',
    ],
    risk_level: 'Moderate',
  },

  'Hyperthyroidism': {
    suggested_medicines: [
      'Methimazole 5-10mg (Rx — anti-thyroid)',
      'Propranolol 20mg (for heart rate control — Rx)',
      'Calcium + Vitamin D supplements',
    ],
    recovery_tips: [
      'Follow up with an endocrinologist regularly',
      'Avoid excessive iodine intake (kelp, seaweed)',
      'Manage stress and get adequate sleep',
      'Eat calcium-rich foods to protect bone density',
      'Monitor heart rate and report palpitations',
    ],
    risk_level: 'Moderate',
  },

  // ── Neurological ──────────────────────────────────────────
  'Migraine': {
    suggested_medicines: [
      'Sumatriptan 50mg (at onset of migraine — Rx)',
      'Ibuprofen 400mg (for mild attacks)',
      'Metoclopramide 10mg (for nausea)',
      'Magnesium 400mg supplement (preventive)',
    ],
    recovery_tips: [
      'Rest in a quiet, dark room during an attack',
      'Apply a cold compress to the forehead or neck',
      'Identify and avoid personal triggers (stress, certain foods, lights)',
      'Maintain a regular sleep schedule',
      'Stay hydrated and avoid skipping meals',
      'Keep a migraine diary to track patterns',
    ],
    risk_level: 'Moderate',
  },

  'Paralysis (Brain Hemorrhage)': {
    suggested_medicines: [
      '⚠ IMMEDIATE EMERGENCY — Call 911 / 108 NOW',
      'Do NOT give any oral medication',
      'Note the time symptoms started (critical for treatment)',
    ],
    recovery_tips: [
      'THIS IS A MEDICAL EMERGENCY — every minute counts',
      'Remember FAST: Face drooping, Arm weakness, Speech difficulty, Time to call emergency',
      'Do not give food or water — aspiration risk',
      'Keep the person comfortable and still',
      'Note exact time of symptom onset for medical team',
    ],
    risk_level: 'High',
  },

  // ── Urological ────────────────────────────────────────────
  'Urinary Tract Infection': {
    suggested_medicines: [
      'Nitrofurantoin 100mg (twice daily for 5 days — Rx)',
      'Trimethoprim 200mg (twice daily — Rx)',
      'Phenazopyridine 200mg (for pain relief)',
      'Cranberry extract supplements',
    ],
    recovery_tips: [
      'Drink at least 10-12 glasses of water daily',
      'Urinate frequently — do not hold urine',
      'Wipe front to back after using the restroom',
      'Avoid caffeine, alcohol, and spicy foods during treatment',
      'Complete the full antibiotic course even if symptoms improve',
    ],
    risk_level: 'Moderate',
  },

  // ── Hepatic ───────────────────────────────────────────────
  'Hepatitis B': {
    suggested_medicines: [
      'Entecavir 0.5mg (antiviral — Rx)',
      'Tenofovir 300mg (antiviral — Rx)',
      'Hepatoprotective supplements (Silymarin)',
    ],
    recovery_tips: [
      'Consult a hepatologist for proper treatment plan',
      'Avoid alcohol completely — it accelerates liver damage',
      'Get vaccinated (if not already) and ensure contacts are vaccinated',
      'Practice safe sex and avoid sharing needles/razors',
      'Follow a high-protein, low-fat diet',
      'Get regular liver function tests (every 3-6 months)',
    ],
    risk_level: 'High',
  },

  // ── Tropical / Infectious ─────────────────────────────────
  'Malaria': {
    suggested_medicines: [
      'Chloroquine phosphate (as per body weight — Rx)',
      'Artemether-Lumefantrine (ACT — Rx)',
      'Acetaminophen for fever management',
      'ORS for hydration',
    ],
    recovery_tips: [
      'Seek medical treatment immediately upon diagnosis',
      'Complete the full antimalarial course',
      'Use mosquito nets and insect repellent',
      'Stay well hydrated and eat nutritious foods',
      'Rest completely until fever subsides',
    ],
    risk_level: 'High',
  },

  'Dengue': {
    suggested_medicines: [
      'Acetaminophen ONLY for fever (avoid aspirin/ibuprofen)',
      'Oral rehydration solution (ORS)',
      'Papaya leaf extract (platelet support — traditional)',
      'IV fluids (if hospitalized)',
    ],
    recovery_tips: [
      'Seek hospital care if platelet count drops below 100,000',
      'Stay hydrated — drink fluids continuously',
      'Do NOT take aspirin or ibuprofen (bleeding risk)',
      'Monitor platelet count daily',
      'Complete bed rest until full recovery',
      'Use mosquito nets to prevent spread',
    ],
    risk_level: 'High',
  },

  'Typhoid': {
    suggested_medicines: [
      'Azithromycin 500mg (once daily for 7 days — Rx)',
      'Ciprofloxacin 500mg (twice daily — Rx)',
      'Acetaminophen for fever',
      'ORS and electrolyte supplements',
    ],
    recovery_tips: [
      'Follow strict bed rest for at least 7-14 days',
      'Drink only boiled or purified water',
      'Eat soft, easily digestible foods',
      'Practice thorough hand hygiene',
      'Complete the full antibiotic course',
      'Get Widal test / blood culture for confirmation',
    ],
    risk_level: 'High',
  },

  // ── Eye / ENT ─────────────────────────────────────────────
  'Drug Reaction': {
    suggested_medicines: [
      'Diphenhydramine 25mg (antihistamine)',
      'Epinephrine auto-injector (for anaphylaxis — carry if prescribed)',
      'Hydrocortisone cream for skin reactions',
      'Seek immediate medical attention for severe reactions',
    ],
    recovery_tips: [
      'Stop the suspected drug immediately',
      'Document the drug name, dose, and reaction details',
      'Carry a medical alert card listing drug allergies',
      'Inform all healthcare providers about the reaction',
      'Seek emergency help if breathing difficulty or swelling occurs',
    ],
    risk_level: 'High',
  },

  // ── Mild / Unspecified ────────────────────────────────────
  'Mild Viral Infection': {
    suggested_medicines: [
      'Acetaminophen 500mg as needed',
      'Multivitamin supplements',
      'Throat lozenges (if sore throat present)',
    ],
    recovery_tips: [
      'Get adequate rest (8+ hours of sleep)',
      'Increase fluid intake — water, warm soups, herbal teas',
      'Monitor symptoms for 48 hours',
      'If symptoms worsen, consult a physician',
    ],
    risk_level: 'Low',
  },

  'Respiratory Concern': {
    suggested_medicines: [
      '⚠ Seek immediate medical attention',
      'Do NOT self-medicate for chest pain',
    ],
    recovery_tips: [
      'Visit an Emergency Room immediately',
      'Avoid physical exertion',
      'Keep an upright sitting position for easier breathing',
      'Call emergency services if pain is severe or worsening',
    ],
    risk_level: 'High',
  },

  'Impetigo': {
    suggested_medicines: [
      'Mupirocin 2% ointment (apply 3 times daily)',
      'Cephalexin 500mg (oral antibiotic — Rx)',
      'Antiseptic wash (chlorhexidine)',
    ],
    recovery_tips: [
      'Keep infected areas clean and covered',
      'Wash hands frequently and avoid touching sores',
      'Do not share towels, clothing, or bedding',
      'Change and wash bed linens daily',
      'Complete the full antibiotic course',
    ],
    risk_level: 'Low',
  },
};

/**
 * Look up a disease in the dictionary.
 * Returns the entry if found, or a generic fallback.
 */
function lookupDisease(diseaseName) {
  // Try exact match first, then case-insensitive
  if (diseaseDictionary[diseaseName]) {
    return diseaseDictionary[diseaseName];
  }

  const key = Object.keys(diseaseDictionary).find(
    (k) => k.toLowerCase() === diseaseName.toLowerCase()
  );

  if (key) {
    return diseaseDictionary[key];
  }

  // Generic fallback for unknown diseases
  return {
    suggested_medicines: [
      'Consult a healthcare professional for proper diagnosis',
      'Acetaminophen 500mg for pain/fever (if needed)',
    ],
    recovery_tips: [
      'Schedule an appointment with your primary care physician',
      'Rest and stay hydrated',
      'Monitor symptoms and seek urgent care if they worsen',
      'Maintain a balanced diet and adequate sleep',
    ],
    risk_level: 'Moderate',
  };
}

module.exports = { diseaseDictionary, lookupDisease };
