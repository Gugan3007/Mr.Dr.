import React, { createContext, useContext, useState } from 'react';

const AssessmentContext = createContext(null);

export const AssessmentProvider = ({ children }) => {
  const [assessmentData, setAssessmentData] = useState({
    demographics: {
      age: '',
      gender: '',
      height: '',
      weight: '',
      temperature: ''
    },
    symptoms: [],
    medicalHistory: {
      existingConditions: '',
      currentMedications: '',
      symptomDuration: '',
      additionalNotes: ''
    }
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [results, setResults] = useState(null);

  const updateDemographics = (data) => {
    setAssessmentData(prev => ({
      ...prev,
      demographics: { ...prev.demographics, ...data }
    }));
  };

  const updateSymptoms = (symptoms) => {
    setAssessmentData(prev => ({
      ...prev,
      symptoms
    }));
  };

  const updateMedicalHistory = (data) => {
    setAssessmentData(prev => ({
      ...prev,
      medicalHistory: { ...prev.medicalHistory, ...data }
    }));
  };

  const resetAssessment = () => {
    setAssessmentData({
      demographics: {
        age: '',
        gender: '',
        height: '',
        weight: '',
        temperature: ''
      },
      symptoms: [],
      medicalHistory: {
        existingConditions: '',
        currentMedications: '',
        symptomDuration: '',
        additionalNotes: ''
      }
    });
    setCurrentStep(1);
    setResults(null);
  };

  return (
    <AssessmentContext.Provider value={{
      assessmentData,
      currentStep,
      setCurrentStep,
      updateDemographics,
      updateSymptoms,
      updateMedicalHistory,
      results,
      setResults,
      resetAssessment
    }}>
      {children}
    </AssessmentContext.Provider>
  );
};

export const useAssessment = () => {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used within AssessmentProvider');
  }
  return context;
};
