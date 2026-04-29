import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import './ChatInterface.css';

export default function ChatInterface({ userName = 'there' }) {
  const [messages, setMessages] = useState([
    { id: 1, text: `Hello ${userName}! I'm MedGuard, your health assistant. I can help with symptoms, lifestyle questions, and next-step guidance.`, sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI response with basic triage behavior.
    setTimeout(() => {
      const normalizedInput = input.toLowerCase();
      let aiResponse = "Thanks for sharing. Can you tell me how long this has been happening and whether symptoms are improving or getting worse?";

      if (normalizedInput.includes('chest pain') || normalizedInput.includes('faint') || normalizedInput.includes('blood')) {
        aiResponse = 'Your message includes potential emergency signs. Please seek immediate medical care or contact local emergency services now.';
      } else if (normalizedInput.includes('headache')) {
        aiResponse = 'Headaches are often linked to stress, dehydration, poor sleep, or eye strain. Try water, rest, and reduced screen exposure; if severe, sudden, or persistent beyond 24-48 hours, consult a clinician promptly.';
      } else if (normalizedInput.includes('sleep')) {
        aiResponse = 'For better sleep, keep a fixed bedtime, avoid caffeine after late afternoon, and reduce screen exposure 60 minutes before bed. If poor sleep lasts more than 2 weeks, consider speaking with a healthcare professional.';
      } else if (normalizedInput.includes('fever')) {
        aiResponse = 'For fever, stay hydrated, rest, and track temperature every few hours. If fever is high, lasts more than 3 days, or is paired with breathing difficulty, seek medical care.';
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: aiResponse, sender: 'ai' }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="chat-container glass-panel">
      <div className="chat-header">
        <div className="ai-persona">
          <div className="ai-icon-bg">
            <Bot size={24} className="text-white" />
          </div>
          <div>
            <h3>MedGuard Assistant</h3>
            <span className="ai-status">Online • Ready to help</span>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className="message-bubble">
              {msg.sender === 'ai' && <Bot size={16} className="msg-icon ai" />}
              {msg.sender === 'user' && <User size={16} className="msg-icon user" />}
              <div className="message-content">
                <p>{msg.text}</p>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper ai">
            <div className="message-bubble typing">
              <Loader2 size={16} className="spin-icon text-primary" />
              <span>MedGuard is typing...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <form onSubmit={handleSend} className="chat-form">
           <input 
             type="text" 
             placeholder="Type your health question or symptoms here..."
             value={input}
             onChange={(e) => setInput(e.target.value)}
             className="chat-input"
             disabled={isTyping}
           />
           <button type="submit" className="btn btn-primary send-btn" disabled={!input.trim() || isTyping}>
             <Send size={18} />
             <span>Send</span>
           </button>
        </form>
        <p className="chat-disclaimer">
          MedGuard is an AI tool for general advice, not a doctor. In an emergency, please call local emergency services immediately.
        </p>
      </div>
    </div>
  );
}
