import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import './ChatInterface.css';

export default function ChatInterface({ userName = 'there' }) {
  const [messages, setMessages] = useState([
    { id: 1, text: `Hello ${userName}! I'm your Mental Health AI. I'm here to listen, provide coping strategies, and support your emotional well-being.`, sender: 'ai' }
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
      
      const fallbackResponses = [
        "I'm hearing that things are feeling heavy right now. Can you tell me a little more about how long you've been feeling this way?",
        "Thank you for sharing that with me. How is this affecting your daily life?",
        "It sounds like you're going through a lot. What kind of support do you feel you need right now?",
        "I'm here for you. Could you elaborate a bit more on what you're experiencing?",
        "That must be really difficult to navigate. What have you tried so far to cope with this?",
        "I hear you. Sometimes just talking about it can be a good first step. What else is on your mind?"
      ];

      let aiResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];

      if (normalizedInput.includes('suicide') || normalizedInput.includes('harm') || normalizedInput.includes('kill') || normalizedInput.includes('end it')) {
        aiResponse = 'I am really sorry you are in so much pain. Your life is valuable, and there is support available right now. Please call or text 988 immediately to connect with someone who can help, or go to the nearest emergency room.';
      } else if (normalizedInput.includes('panic') || normalizedInput.includes('anxious') || normalizedInput.includes('anxiety')) {
        aiResponse = 'It sounds like you are experiencing a lot of anxiety or possibly a panic attack. Let\'s try a grounding exercise: Take a slow, deep breath in through your nose for 4 seconds, hold it for 4 seconds, and exhale slowly for 6 seconds. Try repeating this a few times. How are you feeling now?';
      } else if (normalizedInput.includes('sleep') || normalizedInput.includes('insomnia')) {
        aiResponse = 'Struggling with sleep can really impact your mental health. Try establishing a calming wind-down routine, reducing screen time an hour before bed, and keeping your room cool and dark. If your mind is racing, try writing your thoughts down before trying to sleep.';
      } else if (normalizedInput.includes('depressed') || normalizedInput.includes('sad') || normalizedInput.includes('hopeless')) {
        aiResponse = 'I\'m so sorry you\'re feeling this way. It takes courage to share that. Remember that depression is treatable, and you don\'t have to go through this alone. Reaching out to a mental health professional or a trusted loved one can make a big difference. Would you like some tips on small steps you can take today?';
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
            <h3>Mental Health AI</h3>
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
              <span>Mental Health AI is typing...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <form onSubmit={handleSend} className="chat-form">
           <input 
             type="text" 
             placeholder="Share what's on your mind or how you're feeling..."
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
          Mental Health AI is a supportive tool, not a replacement for professional therapy or medical advice. If you're in crisis, please contact local emergency services or call 988 immediately.
        </p>
      </div>
    </div>
  );
}
