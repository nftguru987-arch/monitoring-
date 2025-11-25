import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, BarChart2 } from 'lucide-react';
import { Dictionary, SystemStats } from '../types';
import { getSecurityAdvice } from '../services/gemini';

interface AiAdvisorProps {
  isDark: boolean;
  t: Dictionary;
  stats: SystemStats;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const AiAdvisor: React.FC<AiAdvisorProps> = ({ isDark, t, stats }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: t.ai_advisor_subtitle,
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string = input) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const response = await getSecurityAdvice(text, stats);

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      text: response,
      sender: 'ai',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  return (
    <div className={`flex flex-col h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      {/* Header */}
      <div className={`p-6 border-b ${isDark ? 'border-gray-700 bg-gray-900/50' : 'border-gray-100 bg-blue-50/50'}`}>
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${isDark ? 'bg-blue-600' : 'bg-blue-500'} shadow-lg shadow-blue-500/20`}>
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.ai_advisor_title}</h3>
            <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
                <p className={`text-xs ${isDark ? 'text-blue-300' : 'text-blue-600'} font-medium`}>Online</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className={`flex-1 overflow-y-auto p-6 space-y-6 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                msg.sender === 'user' 
                  ? 'bg-purple-500 text-white' 
                  : isDark ? 'bg-gray-700 text-blue-400' : 'bg-blue-100 text-blue-600'
              }`}>
                {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div
                className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-br-none'
                    : isDark 
                        ? 'bg-gray-700 text-gray-200 rounded-bl-none border border-gray-600' 
                        : 'bg-gray-100 text-gray-800 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className={`flex items-center gap-2 p-4 rounded-2xl rounded-bl-none ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <Loader2 className={`w-4 h-4 animate-spin ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
              <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Gemini is thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className={`p-4 border-t ${isDark ? 'border-gray-700 bg-gray-900' : 'border-gray-100 bg-gray-50'}`}>
        {/* Quick Actions */}
        <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide pb-2">
            <button 
                onClick={() => handleSendMessage(t.analyze_system)}
                disabled={loading}
                className={`whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isDark 
                    ? 'bg-gray-800 text-blue-300 hover:bg-gray-700 border border-gray-700' 
                    : 'bg-white text-blue-600 hover:bg-blue-50 border border-blue-100'
                }`}
            >
                <BarChart2 className="w-3.5 h-3.5" />
                {t.analyze_system}
            </button>
            <button 
                onClick={() => handleSendMessage("How do I improve battery life?")}
                disabled={loading}
                className={`whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isDark 
                    ? 'bg-gray-800 text-green-300 hover:bg-gray-700 border border-gray-700' 
                    : 'bg-white text-green-600 hover:bg-green-50 border border-green-100'
                }`}
            >
                <Sparkles className="w-3.5 h-3.5" />
                Battery Tips
            </button>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={t.ask_ai_placeholder}
            disabled={loading}
            className={`flex-1 px-4 py-3 rounded-xl outline-none transition-all ${
              isDark
                ? 'bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500/50'
                : 'bg-white text-gray-900 placeholder-gray-400 border border-gray-200 focus:ring-2 focus:ring-blue-500/20'
            }`}
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !input.trim()}
            className={`p-3 rounded-xl transition-all ${
              loading || !input.trim()
                ? isDark ? 'bg-gray-800 text-gray-600' : 'bg-gray-200 text-gray-400'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 active:scale-95'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiAdvisor;