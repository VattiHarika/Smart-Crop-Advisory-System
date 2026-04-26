import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import api from '../api';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I am your AI Agri-Advisor. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/chat', { message: userMsg, language: 'English' });
      setMessages(prev => [...prev, { text: res.data.reply, isBot: true }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: "Sorry, I'm having trouble connecting to the server.", isBot: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button 
        className="btn animate-fade"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          zIndex: 1000
        }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="glass-panel animate-fade" style={{
          position: 'fixed',
          bottom: '6rem',
          right: '2rem',
          width: '350px',
          height: '500px',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden',
          zIndex: 999,
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)'
        }}>
          {/* Header */}
          <div style={{ background: 'var(--primary)', padding: '1rem', fontWeight: 'bold' }}>
            Agri-Advisor AI
          </div>

          {/* Messages */}
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ 
                alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                background: msg.isBot ? 'var(--surface-hover)' : 'var(--primary)',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                borderBottomLeftRadius: msg.isBot ? '0' : '12px',
                borderBottomRightRadius: msg.isBot ? '12px' : '0',
                maxWidth: '85%',
                fontSize: '0.9rem'
              }}>
                {msg.text}
              </div>
            ))}
            {loading && <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>AI is typing...</div>}
          </div>

          {/* Input */}
          <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..." 
              style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', border: 'none', background: 'var(--surface)', color: 'white' }}
            />
            <button className="btn" style={{ padding: '0.5rem 1rem' }} onClick={handleSend} disabled={loading}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
