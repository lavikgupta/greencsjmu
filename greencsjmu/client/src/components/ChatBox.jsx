import React, { useState } from 'react';
import { Send, Bot, User, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

export default function ChatBox({ initialLocation = 'CSE Block' }) {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Hello! I am GreenCSJMU AI Assistant. Ask me about electricity, water, waste, or campus environmental recommendations.`,
      recommendation: null,
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const samplePrompts = [
    "Electricity consumption increased by 18%. What should we do?",
    "Water telemetry surged in Hostel A. How can we fix it?",
    "Suggest waste segregation campaign for CSE Block",
    "What is our campus CO2 reduction target?"
  ];

  const handleSend = async (textToSend) => {
    const queryText = textToSend || input;
    if (!queryText.trim() || loading) return;

    const userMsg = {
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      // Determine type based on prompt keywords
      let type = 'general';
      const q = queryText.toLowerCase();
      if (q.includes('electricity') || q.includes('power') || q.includes('ac')) type = 'electricity';
      else if (q.includes('water') || q.includes('leak')) type = 'water';
      else if (q.includes('waste') || q.includes('cleanliness')) type = 'waste';

      const res = await api.getAIRecommendation({
        type,
        value: 18,
        location: initialLocation,
        query: queryText
      });

      if (res.success) {
        const botMsg = {
          sender: 'bot',
          text: res.data.recommendation,
          actionItems: res.data.actionItems,
          estimatedSavings: res.data.estimatedSavings,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, botMsg]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'Energy saving recommendation: 1. Turn off unused PCs in CSE labs. 2. Set AC temperature to 24°C.',
          timestamp: 'Just now'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden flex flex-col h-[600px]">
      {/* Header */}
      <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-eco-600 flex items-center justify-center text-white font-bold shadow-md shadow-eco-600/30">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base flex items-center gap-2">
              GreenCSJMU AI Eco-Assistant
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold tracking-wider border border-emerald-500/30">
                Rule Engine
              </span>
            </h3>
            <p className="text-xs text-slate-400">Context Location: {initialLocation}</p>
          </div>
        </div>
      </div>

      {/* Suggested Quick Prompts */}
      <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs no-scrollbar">
        <span className="text-[11px] font-bold text-slate-400 uppercase shrink-0 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Demo Prompts:
        </span>
        {samplePrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-eco-500 hover:text-eco-600 transition-colors shrink-0 text-xs font-medium"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Message List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'bot' && (
              <div className="w-8 h-8 rounded-full bg-eco-600 text-white flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-md rounded-2xl p-4 text-xs leading-relaxed space-y-2 ${
              msg.sender === 'user'
                ? 'bg-eco-600 text-white shadow-sm font-medium'
                : 'bg-white text-slate-800 border border-slate-200 shadow-sm'
            }`}>
              <p className="font-medium text-sm">{msg.text}</p>

              {msg.actionItems && msg.actionItems.length > 0 && (
                <div className="mt-2 pt-2 border-t border-slate-100 space-y-1.5">
                  <span className="font-bold text-[11px] uppercase tracking-wider text-eco-700">Recommended Actions:</span>
                  {msg.actionItems.map((action, i) => (
                    <div key={i} className="flex items-start gap-2 text-slate-700 font-normal">
                      <CheckCircle2 className="w-3.5 h-3.5 text-eco-600 shrink-0 mt-0.5" />
                      <span>{action}</span>
                    </div>
                  ))}
                </div>
              )}

              {msg.estimatedSavings && (
                <div className="mt-2 p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold text-[11px]">
                  🌱 {msg.estimatedSavings}
                </div>
              )}

              <span className={`block text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-eco-100' : 'text-slate-400'}`}>
                {msg.timestamp}
              </span>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 items-center text-slate-500 text-xs italic">
            <RefreshCw className="w-4 h-4 animate-spin text-eco-600" />
            Generating AI recommendations based on campus telemetry...
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-white border-t border-slate-200 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask sustainability question or report telemetry spike..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-eco-500"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-4 py-2.5 rounded-xl bg-eco-600 hover:bg-eco-700 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 disabled:opacity-50"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
