import React, { useState } from 'react';
import Button from '../common/Button';
import { FiSend, FiCpu } from 'react-icons/fi';

const GeminiChat = ({ onSend, suggestions }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hello! I\'m your AI inventory assistant. How can I help optimize your supply chain today?' },
  ]);

  const handleSend = async () => {
    if (!message.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: message }]);
    const response = await onSend?.(message);
    setMessages(prev => [...prev, { role: 'ai', content: response || 'Based on current data, consider increasing safety stock for high-demand items.' }]);
    setMessage('');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-4 bg-gradient-to-r from-primary-500 to-secondary-600 text-white">
        <div className="flex items-center gap-2">
          <FiCpu className="w-5 h-5" />
          <h3 className="font-semibold">AI Insights Assistant</h3>
        </div>
      </div>
      <div className="h-96 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] p-3 rounded-lg ${msg.role === 'user' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-800'}`}>
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-gray-100 flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask AI for recommendations..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <Button onClick={handleSend} variant="primary">
          <FiSend className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default GeminiChat;