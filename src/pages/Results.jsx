import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Activity,
  Pill,
  FileText,
  Clock,
  TrendingUp,
  RefreshCw,
  Download,
  Share2,
  Heart
} from 'lucide-react';
import { useAssessment } from '../context/AssessmentContext';

const Results = () => {
  const navigate = useNavigate();
  const { results, assessmentData, resetAssessment } = useAssessment();

  if (!results) {
    navigate('/assessment');
    return null;
  }

  const getRiskColor = (level) => {
    switch (level.toLowerCase()) {
      case 'low':
        return {
          bg: 'bg-emerald-50',
          border: 'border-emerald-200',
          text: 'text-emerald-700',
          icon: 'text-emerald-500',
          gradient: 'from-emerald-500 to-emerald-600'
        };
      case 'moderate':
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-200',
          text: 'text-amber-700',
          icon: 'text-amber-500',
          gradient: 'from-amber-500 to-amber-600'
        };
      case 'high':
        return {
          bg: 'bg-rose-50',
          border: 'border-rose-200',
          text: 'text-rose-700',
          icon: 'text-rose-500',
          gradient: 'from-rose-500 to-rose-600'
        };
      default:
        return {
          bg: 'bg-slate-50',
          border: 'border-slate-200',
          text: 'text-slate-700',
          icon: 'text-slate-500',
          gradient: 'from-slate-500 to-slate-600'
        };
    }
  };

  const getRiskIcon = (level) => {
    switch (level.toLowerCase()) {
      case 'low':
        return CheckCircle2;
      case 'moderate':
        return AlertCircle;
      case 'high':
        return AlertTriangle;
      default:
        return AlertCircle;
    }
  };

  const riskColors = getRiskColor(results.riskLevel);
  const RiskIcon = getRiskIcon(results.riskLevel);

  const getBMICategory = (bmi) => {
    const bmiValue = parseFloat(bmi);
    if (bmiValue < 18.5) return { category: 'Underweight', color: 'text-blue-600' };
    if (bmiValue < 25) return { category: 'Normal', color: 'text-emerald-600' };
    if (bmiValue < 30) return { category: 'Overweight', color: 'text-amber-600' };
    return { category: 'Obese', color: 'text-rose-600' };
  };

  const bmiInfo = getBMICategory(results.bmi);

  const handleNewAssessment = () => {
    resetAssessment();
    navigate('/assessment');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Medical Disclaimer - Prominent */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-yellow-50 border-2 border-yellow-400 rounded-xl p-6"
        >
          <div className="flex items-start space-x-4">
            <AlertTriangle className="h-8 w-8 text-yellow-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-yellow-900 mb-2">
                ⚠️ IMPORTANT MEDICAL DISCLAIMER
              </h3>
              <p className="text-yellow-800 leading-relaxed">
                <strong>This system provides informational guidance based on algorithmic predictions, 
                NOT a medical diagnosis.</strong> The results should not be used as a substitute for 
                professional medical advice, diagnosis, or treatment. <strong>Always consult a certified 
                healthcare professional</strong> for any health concerns or before making any decisions 
                related to your health or treatment.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            Your Health Assessment Results
          </h1>
          <p className="text-slate-600">
            AI-powered analysis based on your symptoms and medical information
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Results Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Risk Score Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className={`card ${riskColors.border} border-2`}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-slate-900">Risk Assessment</h2>
                <RiskIcon className={`h-10 w-10 ${riskColors.icon}`} />
              </div>

              <div className={`${riskColors.bg} rounded-xl p-6 mb-4`}>
                <div className="text-center">
                  <div className={`text-5xl font-bold ${riskColors.text} mb-2`}>
                    {results.riskLevel.toUpperCase()}
                  </div>
                  <p className={`text-sm ${riskColors.text} font-medium`}>Risk Level</p>
                </div>
              </div>

              {/* Confidence Bar */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Confidence Score</span>
                  <span className="text-sm font-bold text-trustBlue-600">{results.confidence}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${results.confidence}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full bg-gradient-to-r ${riskColors.gradient}`}
                  />
                </div>
              </div>
            </motion.div>

            {/* Predicted Condition Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-trustBlue-100 p-3 rounded-xl">
                  <Activity className="h-6 w-6 text-trustBlue-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Predicted Condition</h2>
              </div>

              <div className="bg-gradient-to-br from-trustBlue-50 to-blue-50 rounded-xl p-6 border border-trustBlue-200">
                <div className="text-3xl font-bold text-trustBlue-700 mb-2">
                  {results.prediction}
                </div>
                <p className="text-slate-600">
                  Based on the symptoms and information you provided, our AI has identified 
                  this as the most likely condition.
                </p>
              </div>
            </motion.div>

            {/* Recovery Protocol */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <FileText className="h-6 w-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Action Plan</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recommendations Column */}
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>Suggested Counter-Measures</span>
                  </h3>
                  <ul className="space-y-3">
                    {results.recommendations.map((rec, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-start space-x-3 bg-slate-50 p-3 rounded-lg"
                      >
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{rec}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Medications Column */}
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center space-x-2">
                    <Pill className="h-5 w-5 text-trustBlue-600" />
                    <span>Recovery Protocol</span>
                  </h3>
                  <ul className="space-y-3">
                    {results.medications.map((med, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-start space-x-3 bg-slate-50 p-3 rounded-lg"
                      >
                        <Pill className="h-5 w-5 text-trustBlue-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{med}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* When to Seek Help */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card bg-rose-50 border-rose-200 border-2"
            >
              <div className="flex items-center space-x-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-rose-600" />
                <h2 className="text-xl font-bold text-rose-900">When to Seek Immediate Medical Help</h2>
              </div>

              <ul className="space-y-2">
                {results.whenToSeekHelp.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3 text-rose-800">
                    <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Health Metrics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-trustBlue-600" />
                <span>Health Metrics</span>
              </h3>

              <div className="space-y-4">
                {/* BMI */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-600">BMI</span>
                    <span className={`text-2xl font-bold ${bmiInfo.color}`}>
                      {results.bmi}
                    </span>
                  </div>
                  <div className={`text-sm font-medium ${bmiInfo.color}`}>
                    {bmiInfo.category}
                  </div>
                </div>

                {/* Temperature */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-600">Temperature</span>
                    <span className="text-2xl font-bold text-slate-900">
                      {assessmentData.demographics.temperature}°F
                    </span>
                  </div>
                  <div className="text-sm text-slate-500">
                    {parseFloat(assessmentData.demographics.temperature) > 99.5 ? 'Elevated' : 'Normal'}
                  </div>
                </div>

                {/* Symptoms Count */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-600">Symptoms</span>
                    <span className="text-2xl font-bold text-trustBlue-600">
                      {assessmentData.symptoms.length}
                    </span>
                  </div>
                  <div className="text-sm text-slate-500">Active symptoms reported</div>
                </div>

                {/* Duration */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="h-4 w-4 text-slate-600" />
                    <span className="text-sm font-medium text-slate-600">Duration</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    {assessmentData.medicalHistory.symptomDuration}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card"
            >
              <h3 className="font-bold text-lg text-slate-900 mb-4">Actions</h3>
              
              <div className="space-y-3">
                <button
                  onClick={handleNewAssessment}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <RefreshCw className="h-5 w-5" />
                  <span>New Assessment</span>
                </button>

                <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <Download className="h-5 w-5" />
                  <span>Download Report</span>
                </button>

                <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <Share2 className="h-5 w-5" />
                  <span>Share with Doctor</span>
                </button>
              </div>
            </motion.div>

            {/* Support */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="card bg-trustBlue-50 border-trustBlue-200 border"
            >
              <div className="flex items-center space-x-3 mb-3">
                <Heart className="h-5 w-5 text-trustBlue-600" />
                <h3 className="font-bold text-trustBlue-900">Need Help?</h3>
              </div>
              <p className="text-sm text-trustBlue-700 mb-3">
                If you're unsure about these results or need additional support, 
                please consult with a healthcare professional.
              </p>
              <a
                href="tel:911"
                className="text-sm font-bold text-trustBlue-600 hover:text-trustBlue-700 underline"
              >
                Emergency: Call 911
              </a>
            </motion.div>
          </div>
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-slate-500">
            Assessment completed on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Results;
