import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SYMPTOMS } from '../utils/symptoms';

const SymptomSelector = ({ selectedSymptoms, onSymptomsChange, error }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredSymptoms, setFilteredSymptoms] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = SYMPTOMS.filter(symptom =>
        symptom.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredSymptoms(filtered);
    } else {
      setFilteredSymptoms(SYMPTOMS);
    }
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSymptomToggle = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      onSymptomsChange(selectedSymptoms.filter(s => s !== symptom));
    } else {
      onSymptomsChange([...selectedSymptoms, symptom]);
    }
  };

  const handleRemoveSymptom = (symptom) => {
    onSymptomsChange(selectedSymptoms.filter(s => s !== symptom));
  };

  return (
    <div ref={containerRef} className="relative">
      <label className="label">
        Select Symptoms *
        <span className="text-sm font-normal text-slate-500 ml-2">
          (Select all that apply)
        </span>
      </label>

      {/* Selected Symptoms Tags */}
      {selectedSymptoms.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          <AnimatePresence>
            {selectedSymptoms.map((symptom) => (
              <motion.div
                key={symptom}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="inline-flex items-center space-x-2 bg-trustBlue-100 text-trustBlue-700 px-3 py-2 rounded-lg text-sm font-medium"
              >
                <span>{symptom}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSymptom(symptom)}
                  className="hover:text-trustBlue-900 transition-colors"
                  aria-label={`Remove ${symptom}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder="Search symptoms (e.g., fever, headache, cough...)"
          className={`input-field pl-10 ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
        />
        {selectedSymptoms.length > 0 && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
        )}
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-600 flex items-center space-x-1"
        >
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </motion.p>
      )}

      {/* Dropdown List */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 mt-2 w-full bg-white border border-slate-300 rounded-lg shadow-xl max-h-96 overflow-y-auto"
          >
            {filteredSymptoms.length === 0 ? (
              <div className="p-4 text-center text-slate-500">
                No symptoms found matching "{searchTerm}"
              </div>
            ) : (
              <div className="py-2">
                {filteredSymptoms.map((symptom) => {
                  const isSelected = selectedSymptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => handleSymptomToggle(symptom)}
                      className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between ${
                        isSelected ? 'bg-trustBlue-50' : ''
                      }`}
                    >
                      <span className={`font-medium ${isSelected ? 'text-trustBlue-700' : 'text-slate-700'}`}>
                        {symptom}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="h-5 w-5 text-trustBlue-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Helper Text */}
      <p className="mt-2 text-sm text-slate-500">
        Selected: {selectedSymptoms.length} symptom{selectedSymptoms.length !== 1 ? 's' : ''}
      </p>
    </div>
  );
};

export default SymptomSelector;
