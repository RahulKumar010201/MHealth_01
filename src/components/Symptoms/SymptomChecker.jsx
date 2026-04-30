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
      const isHighUrgency = ['suicide', 'harm', 'end it', 'kill myself'].some((term) =>
        normalized.includes(term),
      );

      setAnalyzing(false);
      setResult({
        condition: isHighUrgency
          ? 'Potential crisis requiring immediate support'
          : 'Emotional Distress / General Anxiety',
        urgency: isHighUrgency ? 'high' : 'low',
        advice: isHighUrgency
          ? [
              'Please reach out for help immediately. Call or text 988.',
              'Go to the nearest emergency room if you feel you cannot stay safe.',
              'Reach out to a trusted family member or friend to be with you.',
            ]
          : [
              'Practice deep breathing or mindfulness exercises.',
              'Take a break and try to engage in a relaxing activity.',
              'If these feelings persist, consider speaking with a mental health professional.',
            ],
      });
    }, 2000);
  };

  return (
    <div className="symptom-checker-container animate-fade-in">
      <div className="checker-header glass-panel">
        <div className="checker-title">
          <Search className="checker-icon text-primary" size={28} />
          <h2>Emotional Assessment</h2>
        </div>
        <p>Describe what you are feeling, {userName}. Our AI will provide coping strategies and suggest an urgency level.</p>
        
        <form className="symptom-form" onSubmit={handleAnalyze}>
          <textarea
            value={symptomInput}
            onChange={(e) => setSymptomInput(e.target.value)}
            placeholder="e.g., I've been feeling overwhelmed, anxious, and finding it hard to sleep lately."
            className="symptom-textarea"
            rows="4"
          />
          <button type="submit" className="btn btn-primary" disabled={analyzing || !symptomInput.trim()}>
            {analyzing ? 'Analyzing Input...' : 'Analyze Feelings'}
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
            <span><strong>Disclaimer:</strong> This tool is for informational purposes only and does not constitute medical or psychiatric advice. Please consult a qualified mental health professional for an accurate diagnosis.</span>
          </div>
        </div>
      )}
    </div>
  );
}
