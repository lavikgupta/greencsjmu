import React from 'react';
import { Leaf, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 mt-12 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-eco-600 flex items-center justify-center text-white font-bold">
            <Leaf className="w-4 h-4" />
          </div>
          <span className="font-bold text-slate-800 text-sm">GreenCSJMU</span>
          <span>– Chhatrapati Shahu Ji Maharaj University AI Sustainable Campus</span>
        </div>

        <div className="flex items-center gap-1">
          <span>Engineered for CSJMU Hackathon with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span className="font-semibold text-slate-700">MERN Stack & AI Recommendation Engine</span>
        </div>
      </div>
    </footer>
  );
}
