import { useState } from 'react';
import { Activity, MessageSquare, ClipboardList, Settings, UserCircle, Menu } from 'lucide-react';
import './App.css';
import HealthMetrics from './components/Dashboard/HealthMetrics';
import ChatInterface from './components/Chat/ChatInterface';
import SymptomChecker from './components/Symptoms/SymptomChecker';

const APP_CONFIG = {
  appName: import.meta.env.VITE_APP_NAME || 'Mental Health AI',
  defaultUserName: import.meta.env.VITE_DEFAULT_USER_NAME || 'Guest User',
  supportPhone: import.meta.env.VITE_SUPPORT_PHONE || '988 (Crisis Lifeline)',
};

const LOCAL_STORAGE_KEY = 'mentalhealth:user-settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [profile, setProfile] = useState(() => {
    try {
      const storedValue = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedValue) return JSON.parse(storedValue);
    } catch {
      // Fall back to safe defaults if localStorage is unavailable.
    }

    return {
      name: APP_CONFIG.defaultUserName,
      ageGroup: 'Adult',
      careGoal: 'General Wellness',
    };
  });

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'chat', label: 'Mental Health AI', icon: MessageSquare },
    { id: 'symptoms', label: 'Emotional Check-in', icon: ClipboardList },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const currentTabLabel = navItems.find((item) => item.id === activeTab)?.label ?? 'Dashboard';

  const handleProfileChange = (field, value) => {
    const updatedProfile = { ...profile, [field]: value };
    setProfile(updatedProfile);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedProfile));
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar glass-panel ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">MH</div>
            {isSidebarOpen && <h2 className="gradient-text">{APP_CONFIG.appName}</h2>}
          </div>
          <button className="toggle-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <Menu className="icon" />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon className="icon" />
                {isSidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <UserCircle className="icon user-icon" />
            {isSidebarOpen && (
              <div className="user-info">
                <span className="user-name">{profile.name}</span>
                <span className="user-status">Online</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-header glass-panel">
          <h1>{currentTabLabel}</h1>
          <div className="header-actions">
            <button className="global-action-btn">
              <span className="status-dot healthy"></span>
              Emergency: {APP_CONFIG.supportPhone}
            </button>
          </div>
        </header>

        <div className="content-area animate-fade-in">
          {activeTab === 'dashboard' && <HealthMetrics userName={profile.name} />}
          {activeTab === 'chat' && <ChatInterface userName={profile.name} />}
          {activeTab === 'symptoms' && <SymptomChecker userName={profile.name} />}
          {activeTab === 'settings' && (
            <section className="glass-panel settings-panel">
              <h2>Personalization & Safety Settings</h2>
              <p>Adjust your profile to make guidance feel more relevant and easier to understand.</p>

              <div className="settings-grid">
                <label>
                  Preferred Name
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => handleProfileChange('name', e.target.value || APP_CONFIG.defaultUserName)}
                    placeholder="Enter your name"
                  />
                </label>
                <label>
                  Age Group
                  <select
                    value={profile.ageGroup}
                    onChange={(e) => handleProfileChange('ageGroup', e.target.value)}
                  >
                    <option>Teen</option>
                    <option>Adult</option>
                    <option>Senior</option>
                  </select>
                </label>
                <label>
                  Primary Focus
                  <select
                    value={profile.careGoal}
                    onChange={(e) => handleProfileChange('careGoal', e.target.value)}
                  >
                    <option>General Mental Wellness</option>
                    <option>Anxiety Management</option>
                    <option>Stress Reduction</option>
                    <option>Better Sleep & Routine</option>
                  </select>
                </label>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
