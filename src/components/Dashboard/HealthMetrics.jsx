import { useEffect, useMemo, useState } from 'react';
import { Heart, Moon, ActivitySquare, Flame, Stethoscope, AlertTriangle, CheckCircle2 } from 'lucide-react';
import './HealthMetrics.css';

const DASHBOARD_METRICS_KEY = 'medguard:dashboard-metrics';

const metricDefinitions = [
  { id: 'heartRate', title: 'Heart Rate', unit: 'bpm', icon: Heart, color: '#ef4444' },
  { id: 'sleepHours', title: 'Sleep', unit: 'hours', icon: Moon, color: '#8b5cf6' },
  { id: 'steps', title: 'Steps', unit: 'steps', icon: ActivitySquare, color: '#10b981' },
  { id: 'calories', title: 'Calories', unit: 'kcal', icon: Flame, color: '#f59e0b' },
];

const defaultMetricValues = {
  heartRate: '72',
  sleepHours: '7.2',
  steps: '8432',
  calories: '1850',
};

export default function HealthMetrics({ userName = 'Guest User' }) {
  const [metricValues, setMetricValues] = useState(() => {
    try {
      const saved = localStorage.getItem(DASHBOARD_METRICS_KEY);
      if (saved) return { ...defaultMetricValues, ...JSON.parse(saved) };
    } catch {
      // Ignore corrupted local values and continue with defaults.
    }
    return defaultMetricValues;
  });
  const [inputData, setInputData] = useState({
    age: '',
    temperature: '',
    durationDays: '',
    symptoms: '',
  });
  const [assessment, setAssessment] = useState(null);

  useEffect(() => {
    localStorage.setItem(DASHBOARD_METRICS_KEY, JSON.stringify(metricValues));
  }, [metricValues]);

  const metrics = useMemo(
    () =>
      metricDefinitions.map((definition) => ({
        ...definition,
        value: metricValues[definition.id] || '0',
      })),
    [metricValues],
  );

  const insights = useMemo(() => {
    const sleep = Number(metricValues.sleepHours || 0);
    const steps = Number(metricValues.steps || 0);
    const heartRate = Number(metricValues.heartRate || 0);

    const generatedInsights = [];

    generatedInsights.push(
      sleep >= 7
        ? { type: 'healthy', message: 'Sleep target is on track. Keep your bedtime consistent.' }
        : { type: 'warning', message: 'Sleep is below 7 hours. Try a fixed sleep routine tonight.' },
    );
    generatedInsights.push(
      steps >= 10000
        ? { type: 'healthy', message: 'Great activity level. You reached your daily steps goal.' }
        : { type: 'warning', message: 'Steps are below 10k. Add a short evening walk if possible.' },
    );
    generatedInsights.push(
      heartRate > 100
        ? { type: 'warning', message: 'Resting heart rate seems elevated. Recheck after 10 minutes rest.' }
        : { type: 'healthy', message: 'Heart rate appears within a typical resting range.' },
    );

    return generatedInsights;
  }, [metricValues]);

  const handleMetricChange = (metricId, value) => {
    setMetricValues((prev) => ({ ...prev, [metricId]: value }));
  };

  const analyzeHealthData = (event) => {
    event.preventDefault();
    const symptoms = inputData.symptoms.toLowerCase();
    const temp = Number(inputData.temperature || 0);
    const days = Number(inputData.durationDays || 0);

    let urgency = 'low';
    let possibleCondition = 'Mild viral illness or fatigue-related symptoms';
    let carePlan = [
      'Hydrate well and rest for 24-48 hours.',
      'Track symptoms twice daily.',
      'Consult a clinician if symptoms persist or worsen.',
    ];

    if (symptoms.includes('chest pain') || symptoms.includes('breathing') || symptoms.includes('faint')) {
      urgency = 'high';
      possibleCondition = 'Potential cardiac or respiratory emergency';
      carePlan = [
        'Seek emergency medical care immediately.',
        'Do not self-medicate for severe chest pain or breathing issues.',
        'Keep emergency contacts informed.',
      ];
    } else if (temp >= 38.5 || symptoms.includes('fever')) {
      urgency = days >= 3 ? 'medium' : 'low';
      possibleCondition = 'Viral fever or upper respiratory infection';
      carePlan = [
        'Increase fluids and rest.',
        'Use fever monitoring every 4-6 hours.',
        'If high fever lasts over 3 days, consult a doctor.',
      ];
    } else if (symptoms.includes('headache') && symptoms.includes('stress')) {
      possibleCondition = 'Tension headache';
      carePlan = [
        'Reduce screen time and take hydration breaks.',
        'Use relaxation techniques and regular sleep timing.',
        'Seek medical advice if headache is severe or recurrent.',
      ];
    }

    setAssessment({ urgency, possibleCondition, carePlan });
  };

  return (
    <div className="health-metrics">
      <div className="welcome-banner glass-panel fade-in">
        <div className="banner-content">
          <h2>Your Daily Snapshot</h2>
          <p>Good to see you, {userName}. Your latest trends look stable and on track.</p>
        </div>
        <div className="banner-illustration">
           {/* Decorative Element */}
           <div className="pulse-ring"></div>
        </div>
      </div>

      <div className="metrics-grid">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div 
              key={metric.id}
              className="metric-card glass-panel"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="metric-header">
                <span className="metric-title">{metric.title}</span>
                <div className="icon-wrapper" style={{ backgroundColor: `${metric.color}20`, color: metric.color }}>
                  <Icon size={20} />
                </div>
              </div>
              <div className="metric-body">
                <h3 className="metric-value">{metric.value} {metric.unit}</h3>
                <span className="metric-status">User input</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="metrics-editor glass-panel fade-in">
        <h3>Update Your Health Metrics</h3>
        <form className="metrics-editor-form">
          {metricDefinitions.map((metric) => (
            <label key={metric.id}>
              {metric.title} ({metric.unit})
              <input
                type="number"
                step="0.1"
                value={metricValues[metric.id]}
                onChange={(e) => handleMetricChange(metric.id, e.target.value)}
              />
            </label>
          ))}
        </form>
      </div>

      <div className="recent-activity glass-panel fade-in" style={{ animationDelay: '0.4s' }}>
        <h3>Recent AI Insights</h3>
        <ul className="insights-list">
          {insights.map((insight) => (
            <li key={insight.message}>
              <div className={`insight-indicator ${insight.type}`}></div>
              <p>{insight.message}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="diagnosis-panel glass-panel fade-in" style={{ animationDelay: '0.5s' }}>
        <div className="diagnosis-title">
          <Stethoscope size={20} />
          <h3>Health Data Check</h3>
        </div>
        <p className="diagnosis-helper">
          {userName}, enter your health details to get possible condition insights and suggested next steps.
        </p>

        <form className="diagnosis-form" onSubmit={analyzeHealthData}>
          <input
            type="number"
            min="1"
            placeholder="Age"
            value={inputData.age}
            onChange={(e) => setInputData((prev) => ({ ...prev, age: e.target.value }))}
          />
          <input
            type="number"
            step="0.1"
            placeholder="Temperature (C)"
            value={inputData.temperature}
            onChange={(e) => setInputData((prev) => ({ ...prev, temperature: e.target.value }))}
          />
          <input
            type="number"
            min="0"
            placeholder="Symptoms duration (days)"
            value={inputData.durationDays}
            onChange={(e) => setInputData((prev) => ({ ...prev, durationDays: e.target.value }))}
          />
          <textarea
            rows="3"
            placeholder="Describe symptoms (e.g., fever, headache, cough, chest pain)"
            value={inputData.symptoms}
            onChange={(e) => setInputData((prev) => ({ ...prev, symptoms: e.target.value }))}
            required
          />
          <button className="btn btn-primary" type="submit">
            Analyze My Data
          </button>
        </form>

        {assessment && (
          <div className="diagnosis-result">
            <div className={`urgency-tag ${assessment.urgency}`}>
              {assessment.urgency === 'high' ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
              <span>{assessment.urgency.toUpperCase()} URGENCY</span>
            </div>
            <p>
              <strong>Possible Condition:</strong> {assessment.possibleCondition}
            </p>
            <ul>
              {assessment.carePlan.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <p className="diagnosis-disclaimer">
              This is informational guidance only, not a confirmed diagnosis or medical prescription.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
