import { useEffect, useMemo, useState } from 'react';
import { Heart, Moon, ActivitySquare, Flame, Stethoscope, AlertTriangle, CheckCircle2 } from 'lucide-react';
import './HealthMetrics.css';

const DASHBOARD_METRICS_KEY = 'mentalhealth:dashboard-metrics';

const metricDefinitions = [
  { id: 'moodLevel', title: 'Mood Level', unit: '/ 10', icon: Heart, color: '#ef4444' },
  { id: 'sleepHours', title: 'Sleep', unit: 'hours', icon: Moon, color: '#8b5cf6' },
  { id: 'stressLevel', title: 'Stress Level', unit: '/ 10', icon: AlertTriangle, color: '#f59e0b' },
  { id: 'mindfulness', title: 'Mindfulness', unit: 'min', icon: Flame, color: '#10b981' },
];

const defaultMetricValues = {
  moodLevel: '7',
  sleepHours: '7.2',
  stressLevel: '4',
  mindfulness: '15',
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
    energy: '',
    anxietyLevel: '',
    durationDays: '',
    feelings: '',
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
    const mood = Number(metricValues.moodLevel || 0);
    const stress = Number(metricValues.stressLevel || 0);

    const generatedInsights = [];

    generatedInsights.push(
      sleep >= 7
        ? { type: 'healthy', message: 'Sleep target is on track. Good rest supports emotional balance.' }
        : { type: 'warning', message: 'Sleep is below 7 hours. Lack of sleep can increase anxiety and affect mood.' },
    );
    generatedInsights.push(
      mood >= 7
        ? { type: 'healthy', message: 'Your mood is holding up well today. Keep doing what brings you joy!' }
        : { type: 'warning', message: 'It seems you are feeling a bit low. Consider reaching out to a friend or taking a break.' },
    );
    generatedInsights.push(
      stress > 6
        ? { type: 'warning', message: 'Stress levels seem high. Try taking a 5-minute mindfulness or breathing break.' }
        : { type: 'healthy', message: 'Stress levels are currently manageable. Good job maintaining balance.' },
    );

    return generatedInsights;
  }, [metricValues]);

  const handleMetricChange = (metricId, value) => {
    setMetricValues((prev) => ({ ...prev, [metricId]: value }));
  };

  const analyzeHealthData = (event) => {
    event.preventDefault();
    const feelings = inputData.feelings.toLowerCase();
    const anxiety = Number(inputData.anxietyLevel || 0);
    const days = Number(inputData.durationDays || 0);

    let urgency = 'low';
    let possibleCondition = 'General stress or mild anxiety';
    let carePlan = [
      'Take time for self-care and relaxation today.',
      'Consider journaling your thoughts to process them.',
      'If feelings persist or worsen, consider speaking with a therapist.',
    ];

    if (feelings.includes('suicide') || feelings.includes('harm') || feelings.includes('end it')) {
      urgency = 'high';
      possibleCondition = 'Mental health crisis / High distress';
      carePlan = [
        'Please reach out for immediate help. Call or text 988.',
        'Do not stay alone if you are feeling unsafe.',
        'Contact a trusted friend, family member, or go to the emergency room.',
      ];
    } else if (anxiety >= 8 || feelings.includes('panic')) {
      urgency = days >= 3 ? 'medium' : 'medium';
      possibleCondition = 'Elevated anxiety or panic symptoms';
      carePlan = [
        'Practice deep breathing (e.g., box breathing: 4s in, 4s hold, 4s out, 4s hold).',
        'Step away from overwhelming environments if possible.',
        'If panic attacks become frequent, consult a healthcare provider.',
      ];
    } else if (feelings.includes('depress') || feelings.includes('sad') || feelings.includes('hopeless')) {
      urgency = days >= 14 ? 'medium' : 'low';
      possibleCondition = 'Depressive feelings or low mood';
      carePlan = [
        'Acknowledge your feelings without judgment.',
        'Try to accomplish one small task today, even just getting out of bed.',
        'If this lasts more than two weeks, reaching out to a professional is highly recommended.',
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
          <Heart size={20} />
          <h3>Emotional Check-in</h3>
        </div>
        <p className="diagnosis-helper">
          {userName}, share how you're feeling to receive personalized coping strategies and guidance.
        </p>

        <form className="diagnosis-form" onSubmit={analyzeHealthData}>
          <input
            type="number"
            min="1"
            max="10"
            placeholder="Energy Level (1-10)"
            value={inputData.energy}
            onChange={(e) => setInputData((prev) => ({ ...prev, energy: e.target.value }))}
          />
          <input
            type="number"
            min="1"
            max="10"
            placeholder="Anxiety Level (1-10)"
            value={inputData.anxietyLevel}
            onChange={(e) => setInputData((prev) => ({ ...prev, anxietyLevel: e.target.value }))}
          />
          <input
            type="number"
            min="0"
            placeholder="How long have you felt this way (days)"
            value={inputData.durationDays}
            onChange={(e) => setInputData((prev) => ({ ...prev, durationDays: e.target.value }))}
          />
          <textarea
            rows="3"
            placeholder="Describe your thoughts and feelings (e.g., overwhelmed, sad, anxious)"
            value={inputData.feelings}
            onChange={(e) => setInputData((prev) => ({ ...prev, feelings: e.target.value }))}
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
              This is informational guidance only, not a psychiatric diagnosis or medical advice.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
