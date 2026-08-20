import React, { useState } from 'react';
import { MapPin, Zap, Droplets, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CampusHeatmap() {
  const navigate = useNavigate();
  const [selectedBlock, setSelectedBlock] = useState(null);

  const blocks = [
    { id: 'cse', name: 'CSE Block', status: 'Warning', score: 72, elec: '1,450 kWh', water: '820 L', color: 'bg-amber-500' },
    { id: 'mech', name: 'Mechanical Block', status: 'Good', score: 84, elec: '1,120 kWh', water: '950 L', color: 'bg-emerald-500' },
    { id: 'elec', name: 'Electrical Block', status: 'Optimal', score: 91, elec: '890 kWh', water: '610 L', color: 'bg-teal-500' },
    { id: 'lib', name: 'Library', status: 'Optimal', score: 89, elec: '740 kWh', water: '430 L', color: 'bg-teal-500' },
    { id: 'hostelA', name: 'Hostel A', status: 'Action Needed', score: 68, elec: '2,100 kWh', water: '1,850 L', color: 'bg-rose-500' },
    { id: 'hostelB', name: 'Hostel B', status: 'Good', score: 81, elec: '1,680 kWh', water: '1,420 L', color: 'bg-emerald-500' },
    { id: 'admin', name: 'Administrative Block', status: 'Optimal', score: 88, elec: '980 kWh', water: '520 L', color: 'bg-teal-500' },
    { id: 'sports', name: 'Sports Ground', status: 'Optimal', score: 95, elec: '320 kWh', water: '1,100 L', color: 'bg-emerald-500' }
  ];

  const active = selectedBlock || blocks[0];

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <MapPin className="w-5 h-5 text-eco-600" />
            CSJMU Interactive Campus Eco-Heatmap
          </h3>
          <p className="text-xs text-slate-500">Live IoT telemetry & sustainability index per department block</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-teal-500"></span> Optimal (85+)</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Good (75-84)</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Spike (70-74)</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Critical (&lt;70)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Grid */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          {blocks.map((block) => (
            <button
              key={block.id}
              onClick={() => setSelectedBlock(block)}
              className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between h-28 ${
                active.id === block.id
                  ? 'bg-white border-eco-500 ring-2 ring-eco-500/20 shadow-md scale-[1.02]'
                  : 'bg-white/80 border-slate-200 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-slate-800 line-clamp-1">{block.name}</span>
                <span className={`w-2.5 h-2.5 rounded-full ${block.color} shrink-0`}></span>
              </div>

              <div>
                <div className="text-xl font-extrabold text-slate-900">{block.score}</div>
                <span className="text-[10px] text-slate-500 font-medium">{block.status}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Block Info Panel */}
        <div className="bg-slate-900 text-white p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-eco-400">Block Diagnostic</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] font-bold text-slate-300">
                {active.status}
              </span>
            </div>

            <h4 className="text-lg font-bold mt-3 text-white">{active.name}</h4>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-xs bg-slate-800/80 p-2.5 rounded-xl">
                <span className="text-slate-400 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" /> Electricity Usage
                </span>
                <span className="font-bold text-white">{active.elec}</span>
              </div>

              <div className="flex items-center justify-between text-xs bg-slate-800/80 p-2.5 rounded-xl">
                <span className="text-slate-400 flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-sky-400" /> Water Consumption
                </span>
                <span className="font-bold text-white">{active.water}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <button
              onClick={() => navigate('/ai-assistant', { state: { location: active.name } })}
              className="w-full py-2 px-3 rounded-xl bg-eco-600 hover:bg-eco-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
            >
              Run AI Diagnostic Audit <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => navigate('/report-issue', { state: { location: active.name } })}
              className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
            >
              Report Environmental Issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
