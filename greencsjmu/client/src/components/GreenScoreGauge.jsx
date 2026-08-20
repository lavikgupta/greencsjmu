import React from 'react';
import { Award, TrendingUp, CheckCircle, Zap, Droplets, Trash2, Users } from 'lucide-react';

export default function GreenScoreGauge({ score = 78, previous = 74, improvement = 5.4, breakdown }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-eco-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-eco-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Radial Gauge */}
        <div className="flex flex-col items-center">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="text-slate-800"
                strokeWidth="14"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="text-eco-500 transition-all duration-1000 ease-out"
                strokeWidth="14"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                {score}
              </span>
              <span className="text-slate-400 text-sm font-semibold block">/ 100</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block mt-0.5">
                Green Score
              </span>
            </div>
          </div>

          <div className="mt-2 flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 text-xs font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+{improvement}% vs last month</span>
          </div>
        </div>

        {/* Algorithm Factors Breakdown */}
        <div className="flex-1 w-full space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h4 className="text-sm font-bold text-slate-200">Campus Green Score Index</h4>
            <span className="text-xs text-slate-400">CSJMU Sustainability Weighted Algorithm</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-slate-300">Electricity (30%)</span>
              </div>
              <span className="font-bold text-white">{breakdown?.electricityEfficiency || 82}%</span>
            </div>

            <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-sky-400" />
                <span className="text-slate-300">Water (25%)</span>
              </div>
              <span className="font-bold text-white">{breakdown?.waterEfficiency || 79}%</span>
            </div>

            <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">Waste (20%)</span>
              </div>
              <span className="font-bold text-white">{breakdown?.wasteManagement || 75}%</span>
            </div>

            <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-400" />
                <span className="text-slate-300">Student Drive (15%)</span>
              </div>
              <span className="font-bold text-white">{breakdown?.studentParticipation || 85}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
