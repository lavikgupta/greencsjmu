import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import ChatBox from '../components/ChatBox';
import { useLocation } from 'react-router-dom';
import { Bot, Sparkles, Zap, Droplets, Trash2, CheckCircle2 } from 'lucide-react';

export default function AIAssistantPage() {
  const locationState = useLocation().state;
  const contextLocation = locationState?.location || 'CSE Block';

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <Sidebar />

        <main className="flex-1 space-y-6 min-w-0">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
                <Bot className="w-7 h-7 text-eco-600" />
                AI Sustainability Assistant
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Local rule-based recommendation engine analyzing electricity, water, and waste telemetry.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-full border border-emerald-200 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Context Location: {contextLocation}</span>
            </div>
          </div>

          <ChatBox initialLocation={contextLocation} />
        </main>
      </div>

      <Footer />
    </div>
  );
}
