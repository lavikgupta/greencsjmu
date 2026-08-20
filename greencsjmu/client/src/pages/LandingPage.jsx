import React from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Zap,
  Droplets,
  Trash2,
  Bot,
  AlertTriangle,
  Trophy,
  ShieldCheck,
  ArrowRight,
  TrendingDown,
  Sparkles,
  CheckCircle
} from 'lucide-react';

export default function LandingPage() {
  const stats = [
    { label: 'Campus Green Score', value: '78 / 100', change: '+5.4% improvement' },
    { label: 'Active Green Students', value: '1,420+', change: '5 Departments' },
    { label: 'CO2 Reduction', value: '1,280 kg', change: 'This Month' },
    { label: 'Issues Resolved', value: '94%', change: '24h average SLA' }
  ];

  const features = [
    {
      icon: Zap,
      title: 'IoT Telemetry Monitoring',
      desc: 'Real-time tracking of electricity (kWh), water (Lers), and waste across CSJMU blocks.'
    },
    {
      icon: Bot,
      title: 'AI Eco Assistant',
      desc: 'Contextual AI recommendations to reduce power spikes, repair leakages, and optimize HVAC.'
    },
    {
      icon: AlertTriangle,
      title: 'Issue Reporting & SLA',
      desc: 'Students report environmental issues with automated ticket IDs and live status tracking.'
    },
    {
      icon: Trophy,
      title: 'Gamification & Leaderboard',
      desc: 'Earn Green Points for activities, unlock badges, and represent your department on rankings.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-eco-500">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-eco-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-eco-600 to-teal-500 flex items-center justify-center shadow-lg shadow-eco-500/30">
            <Leaf className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">GreenCSJMU</h1>
            <span className="text-[11px] font-bold text-eco-400 uppercase tracking-widest block -mt-1">
              AI Powered Sustainable Campus
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-5 py-2.5 rounded-xl text-sm font-bold bg-eco-600 hover:bg-eco-500 text-white shadow-lg shadow-eco-600/30 transition-all hover:scale-105"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700 text-eco-400 text-xs font-semibold mb-6 shadow-inner">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>CSJMU Smart Campus Hackathon Prototype</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
          Transforming CSJMU into a <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-eco-400 bg-clip-text text-transparent">
            Smart & Eco-Friendly Campus
          </span>
        </h1>

        <p className="mt-6 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Monitor energy and water metrics, leverage AI-powered recommendations, report environmental issues, and earn Green Points for sustainability drives across Chhatrapati Shahu Ji Maharaj University.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/dashboard"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-eco-600 hover:bg-eco-500 text-white font-extrabold text-base shadow-xl shadow-eco-600/30 transition-all flex items-center justify-center gap-3 hover:scale-105"
          >
            Explore Dashboard <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            to="/report-issue"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-extrabold text-base transition-all flex items-center justify-center gap-2"
          >
            <AlertTriangle className="w-5 h-5 text-amber-400" /> Report an Issue
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {stats.map((s, idx) => (
            <div key={idx} className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-2xl text-left backdrop-blur-md">
              <span className="text-xs text-slate-400 font-semibold">{s.label}</span>
              <div className="text-2xl font-black text-white mt-1">{s.value}</div>
              <span className="text-[11px] font-bold text-emerald-400 mt-1 block">{s.change}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="bg-slate-950 py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-bold uppercase tracking-wider">
                The Problem
              </span>
              <h2 className="text-3xl font-extrabold text-white">
                Unmonitored Campus Resource Loss & Low Student Engagement
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Large university campuses like CSJMU consume tens of thousands of kWh of electricity and thousands of liters of water daily. Pipe leakages, left-on lab electronics, unsegregated waste, and lack of incentive hinder institutional carbon neutrality goals.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 shadow-2xl">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
                The GreenCSJMU Solution
              </span>
              <h3 className="text-2xl font-extrabold text-white">
                Data-Driven AI Analytics & Gamified Action
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-eco-400 shrink-0 mt-0.5" />
                  <span>Real-time telemetry dashboard for electricity, water, and waste.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-eco-400 shrink-0 mt-0.5" />
                  <span>Rule-based AI Eco Assistant for immediate energy audits.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-eco-400 shrink-0 mt-0.5" />
                  <span>Gamification points (+10 to +30) and competitive department leaderboards.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white">Platform Modules & Features</h2>
          <p className="text-slate-400 text-sm mt-2">Built specifically for CSJMU students, faculty, and administration</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="bg-slate-800/40 border border-slate-700/60 p-6 rounded-3xl hover:border-eco-500/50 transition-all group">
                <div className="w-12 h-12 rounded-2xl bg-eco-500/10 text-eco-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Environmental Impact Summary */}
      <section className="bg-gradient-to-r from-eco-900 via-slate-900 to-slate-900 py-16 border-t border-slate-800 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-black text-white">Ready to make CSJMU greener?</h2>
          <p className="text-slate-300 text-sm mt-3">Join hundreds of students and faculty members contributing to campus sustainability.</p>
          <div className="mt-8">
            <Link
              to="/register"
              className="px-8 py-3.5 rounded-2xl bg-eco-500 hover:bg-eco-400 text-white font-extrabold text-sm shadow-lg shadow-eco-500/20 inline-block transition-transform hover:scale-105"
            >
              Create Account & Earn Points
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
