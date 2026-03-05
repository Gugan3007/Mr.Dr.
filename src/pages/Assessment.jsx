import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Thermometer, 
  FileText, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  AlertCircle
} from 'lucide-react';
import { useAssessment } from '../context/AssessmentContext';
import { useAuth } from '../context/AuthContext';
import SymptomSelector from '../components/SymptomSelector';
import { GENDER_OPTIONS, DURATION_OPTIONS } from '../utils/symptoms';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

const Assessment = () => {
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const {
    assessmentData,
    currentStep,
    setCurrentStep,
    updateDemographics,
    updateSymptoms,
    updateMedicalHistory,
    setResults
  } = useAssessment();

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 3;
  const progressPercentage = (currentStep / totalSteps) * 100;

  const steps = [
    { number: 1, title: 'Demographics', icon: User },
    { number: 2, title: 'Symptoms', icon: Thermometer },
    { number: 3, title: 'Medical History', icon: FileText }
  ];

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!assessmentData.demographics.age || assessmentData.demographics.age < 1 || assessmentData.demographics.age > 120) {
        newErrors.age = 'Please enter a valid age (1-120)';
      }
      if (!assessmentData.demographics.gender) {
        newErrors.gender = 'Please select your gender';
      }
      if (!assessmentData.demographics.height || assessmentData.demographics.height < 50 || assessmentData.demographics.height > 300) {
        newErrors.height = 'Please enter a valid height in cm (50-300)';
      }
      if (!assessmentData.demographics.weight || assessmentData.demographics.weight < 10 || assessmentData.demographics.weight > 500) {
        newErrors.weight = 'Please enter a valid weight in kg (10-500)';
      }
      if (!assessmentData.demographics.temperature || assessmentData.demographics.temperature < 95 || assessmentData.demographics.temperature > 108) {
        newErrors.temperature = 'Please enter a valid temperature in °F (95-108)';
      }
    }

    if (step === 2) {
      if (assessmentData.symptoms.length === 0) {
        newErrors.symptoms = 'Please select at least one symptom';
      }
    }

    if (step === 3) {
      if (!assessmentData.medicalHistory.symptomDuration) {
        newErrors.symptomDuration = 'Please select symptom duration';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const calculateBMI = () => {
    const height = parseFloat(assessmentData.demographics.height) / 100; // convert cm to m
    const weight = parseFloat(assessmentData.demographics.weight);
    return (weight / (height * height)).toFixed(1);
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);

    // Prepare payload for backend
    const payload = {
      symptoms_input: assessmentData.symptoms,
      demographics: {
        height: parseFloat(assessmentData.demographics.height),
        weight: parseFloat(assessmentData.demographics.weight),
        temperature: parseFloat(assessmentData.demographics.temperature),
        bloodPressure: assessmentData.demographics.bloodPressure || null
      },
      medicalHistory: {
        existingConditions: assessmentData.medicalHistory.existingConditions || ''
      }
    };

    try {
      const token = getToken();
      const response = await axios.post(`${API_URL}/predictions`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const { prediction, medicalRecord } = response.data.data;

      const resultsData = {
        prediction: prediction.predicted_disease,
        confidence: prediction.confidence_score,
        riskLevel: prediction.risk_level.toLowerCase(),
        bmi: medicalRecord.bmi || calculateBMI(),
        recommendations: prediction.recovery_tips,
        medications: prediction.suggested_medicines,
        whenToSeekHelp: [
          'If symptoms persist for more than 3 days',
          'If temperature exceeds 103°F (39.4°C)',
          'If you experience difficulty breathing',
          'If symptoms worsen rapidly'
        ]
      };

      setResults(resultsData);
      navigate('/results');
    } catch (error) {
      console.error('Error submitting assessment:', error);
      const msg = error.response?.data?.message || 'An error occurred. Please try again.';
      setErrors({ submit: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            Health Assessment
          </h1>
          <p className="text-slate-600">
            Please provide accurate information for the best recommendations
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;

              return (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={{
                        scale: isActive ? 1.1 : 1,
                        backgroundColor: isCompleted ? '#10b981' : isActive ? '#2563eb' : '#e2e8f0'
                      }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                        isCompleted ? 'bg-emerald-500' : isActive ? 'bg-trustBlue-600' : 'bg-slate-300'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-6 w-6 text-white" />
                      ) : (
                        <Icon className={`h-6 w-6 ${isActive || isCompleted ? 'text-white' : 'text-slate-600'}`} />
                      )}
                    </motion.div>
                    <span className={`text-sm font-medium ${isActive ? 'text-trustBlue-600' : 'text-slate-600'}`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="flex-1 h-1 mx-4 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: currentStep > step.number ? '100%' : '0%' }}
                        transition={{ duration: 0.3 }}
                        className="h-full bg-emerald-500"
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-trustBlue-600 to-trustBlue-500"
            />
          </div>
        </div>

        {/* Form Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="card"
        >
          {/* Step 1: Demographics */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Patient Demographics</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="age" className="label">Age *</label>
                  <input
                    id="age"
                    type="number"
                    min="1"
                    max="120"
                    value={assessmentData.demographics.age}
                    onChange={(e) => updateDemographics({ age: e.target.value })}
                    className={`input-field ${errors.age ? 'border-red-500' : ''}`}
                    placeholder="25"
                  />
                  {errors.age && (
                    <p className="mt-2 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="h-4 w-4" />
                      <span>{errors.age}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="gender" className="label">Gender *</label>
                  <select
                    id="gender"
                    value={assessmentData.demographics.gender}
                    onChange={(e) => updateDemographics({ gender: e.target.value })}
                    className={`input-field ${errors.gender ? 'border-red-500' : ''}`}
                  >
                    <option value="">Select gender</option>
                    {GENDER_OPTIONS.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  {errors.gender && (
                    <p className="mt-2 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="h-4 w-4" />
                      <span>{errors.gender}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="height" className="label">Height (cm) *</label>
                  <input
                    id="height"
                    type="number"
                    min="50"
                    max="300"
                    value={assessmentData.demographics.height}
                    onChange={(e) => updateDemographics({ height: e.target.value })}
                    className={`input-field ${errors.height ? 'border-red-500' : ''}`}
                    placeholder="170"
                  />
                  {errors.height && (
                    <p className="mt-2 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="h-4 w-4" />
                      <span>{errors.height}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="weight" className="label">Weight (kg) *</label>
                  <input
                    id="weight"
                    type="number"
                    min="10"
                    max="500"
                    value={assessmentData.demographics.weight}
                    onChange={(e) => updateDemographics({ weight: e.target.value })}
                    className={`input-field ${errors.weight ? 'border-red-500' : ''}`}
                    placeholder="70"
                  />
                  {errors.weight && (
                    <p className="mt-2 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="h-4 w-4" />
                      <span>{errors.weight}</span>
                    </p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="temperature" className="label">Current Temperature (°F) *</label>
                  <input
                    id="temperature"
                    type="number"
                    step="0.1"
                    min="95"
                    max="108"
                    value={assessmentData.demographics.temperature}
                    onChange={(e) => updateDemographics({ temperature: e.target.value })}
                    className={`input-field ${errors.temperature ? 'border-red-500' : ''}`}
                    placeholder="98.6"
                  />
                  {errors.temperature && (
                    <p className="mt-2 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="h-4 w-4" />
                      <span>{errors.temperature}</span>
                    </p>
                  )}
                  <p className="mt-2 text-sm text-slate-500">Normal body temperature is around 98.6°F (37°C)</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Symptoms */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Symptom Selection</h2>
              
              <SymptomSelector
                selectedSymptoms={assessmentData.symptoms}
                onSymptomsChange={updateSymptoms}
                error={errors.symptoms}
              />

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Tip:</strong> Select all symptoms you are currently experiencing. 
                  The more accurate your selection, the better our AI can assess your condition.
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Medical History */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Medical History & Duration</h2>
              
              <div>
                <label htmlFor="symptomDuration" className="label">How long have you had these symptoms? *</label>
                <select
                  id="symptomDuration"
                  value={assessmentData.medicalHistory.symptomDuration}
                  onChange={(e) => updateMedicalHistory({ symptomDuration: e.target.value })}
                  className={`input-field ${errors.symptomDuration ? 'border-red-500' : ''}`}
                >
                  <option value="">Select duration</option>
                  {DURATION_OPTIONS.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                {errors.symptomDuration && (
                  <p className="mt-2 text-sm text-red-600 flex items-center space-x-1">
                    <AlertCircle className="h-4 w-4" />
                    <span>{errors.symptomDuration}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="existingConditions" className="label">
                  Existing Medical Conditions
                  <span className="text-sm font-normal text-slate-500 ml-2">(Optional)</span>
                </label>
                <textarea
                  id="existingConditions"
                  rows="3"
                  value={assessmentData.medicalHistory.existingConditions}
                  onChange={(e) => updateMedicalHistory({ existingConditions: e.target.value })}
                  className="input-field"
                  placeholder="e.g., Diabetes, Hypertension, Asthma..."
                />
              </div>

              <div>
                <label htmlFor="currentMedications" className="label">
                  Current Medications
                  <span className="text-sm font-normal text-slate-500 ml-2">(Optional)</span>
                </label>
                <textarea
                  id="currentMedications"
                  rows="3"
                  value={assessmentData.medicalHistory.currentMedications}
                  onChange={(e) => updateMedicalHistory({ currentMedications: e.target.value })}
                  className="input-field"
                  placeholder="List any medications you are currently taking..."
                />
              </div>

              <div>
                <label htmlFor="additionalNotes" className="label">
                  Additional Notes
                  <span className="text-sm font-normal text-slate-500 ml-2">(Optional)</span>
                </label>
                <textarea
                  id="additionalNotes"
                  rows="4"
                  value={assessmentData.medicalHistory.additionalNotes}
                  onChange={(e) => updateMedicalHistory({ additionalNotes: e.target.value })}
                  className="input-field"
                  placeholder="Any other information you think might be relevant..."
                />
              </div>

              {errors.submit && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-800 flex items-center space-x-2">
                    <AlertCircle className="h-5 w-5" />
                    <span>{errors.submit}</span>
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex justify-between items-center pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="btn-secondary flex items-center space-x-2 disabled:opacity-50"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>

            {currentStep < totalSteps ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={handleNext}
                className="btn-primary flex items-center space-x-2"
              >
                <span>Next Step</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-primary flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Assessment</span>
                    <CheckCircle className="h-5 w-5" />
                  </>
                )}
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center"
        >
          <p className="text-sm text-slate-500 flex items-center justify-center space-x-2">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span>Your data is encrypted and secure</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Assessment;
