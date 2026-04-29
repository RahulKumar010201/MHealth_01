import { useState } from 'react';
import { Search, Info, AlertTriangle, CheckCircle2 } from 'lucide-react';
import './SymptomChecker.css';

export default function SymptomChecker({ userName = 'User' }) {
  const [symptomInput, setSymptomInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!symptomInput.trim()) return;

    setAnalyzing(true);
    // Simulate AI analysis delay with simple risk categorization.
    setTimeout(() => {
      const normalized = symptomInput.toLowerCase();
      const isHighUrgency = ['chest pain', 'difficulty breathing', 'fainting', 'seizure'].some((term) =>
        normalized.includes(term),
      );

      setAnalyzing(false);
      setResult({
        condition: isHighUrgency
          ? 'Potential serious condition requiring urgent evaluation'
          : 'Mild Viral Infection / Common Cold',
        urgency: isHighUrgency ? 'high' : 'low',
        advice: isHighUrgency
          ? [
              'Seek urgent medical care right away.',
              'Do not drive yourself if you are dizzy or unstable.',
              'Carry your medication/allergy list if available.',
            ]
          : [
              'Rest and get plenty of sleep.',
              'Stay hydrated by drinking water or clear fluids.',
              'If symptoms worsen or persist for over a week, consult a physician.',
            ],
      });
    }, 2000);
  };

  return (
    <div className="symptom-checker-container animate-fade-in">
      <div className="checker-header glass-panel">
        <div className="checker-title">
          <Search className="checker-icon text-primary" size={28} />
          <h2>AI Symptom Checker</h2>
        </div>
        <p>Describe what you are feeling, {userName}. MedGuard will provide general guidance and suggest urgency level.</p>
        
        <form className="symptom-form" onSubmit={handleAnalyze}>
          <textarea
            value={symptomInput}
            onChange={(e) => setSymptomInput(e.target.value)}
            placeholder="e.g., I have a mild headache, a sore throat, and have been feeling fatigued since yesterday morning."
            className="symptom-textarea"
            rows="4"
          />
          <button type="submit" className="btn btn-primary" disabled={analyzing || !symptomInput.trim()}>
            {analyzing ? 'Analyzing Symptoms...' : 'Analyze Symptoms'}
          </button>
        </form>
      </div>

      {result && (
        <div className="checker-result glass-panel animate-fade-in">
          <div className="result-header">
            <h3>Analysis Complete</h3>
            {result.urgency === 'low' && <span className="badge badge-success"><CheckCircle2 size={14}/> Low Urgency</span>}
            {result.urgency === 'high' && <span className="badge badge-danger"><AlertTriangle size={14}/> High Urgency</span>}
          </div>
          
          <div className="result-body">
            <div className="result-condition">
              <span className="label">Possible Condition:</span>
              <span className="value">{result.condition}</span>
            </div>
            
            <div className="result-advice">
              <span className="label">Recommended Actions:</span>
              <ul>
                {result.advice.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="medical-disclaimer">
            <Info size={16} />
            <span><strong>Disclaimer:</strong> This tool is for informational purposes only and does not constitute medical advice. Please consult a healthcare professional for an accurate diagnosis.</span>
          </div>
        </div>
      )}
    </div>
  );
}
