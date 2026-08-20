import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { User, Award, ShieldCheck, Zap, Download, CheckCircle, Leaf } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await api.getProfile();
      if (res.success) {
        setProfile(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const activeUser = profile || user || {};

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <Sidebar />

        <main className="flex-1 space-y-6 min-w-0">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-eco-600 to-teal-500 text-white font-black text-3xl flex items-center justify-center shadow-lg shadow-eco-600/20">
              {activeUser.name ? activeUser.name[0].toUpperCase() : 'U'}
            </div>

            <div className="space-y-1 text-center sm:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl font-black text-slate-900">{activeUser.name}</h1>
                <span className="px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                  {activeUser.role || 'Student'}
                </span>
              </div>
              <p className="text-xs text-slate-500">{activeUser.email}</p>
              <p className="text-xs font-semibold text-slate-700">{activeUser.department}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center px-6">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Green Points</span>
              <span className="text-3xl font-black text-eco-700">{activeUser.greenPoints || 240}</span>
            </div>
          </div>

          {/* Badges Section */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              <Award className="w-5 h-5 text-eco-600" />
              Sustainability Badges & Achievements
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                  🌿
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Eco Ambassador</h4>
                  <span className="text-[10px] text-slate-500 font-semibold">Earned Jan 2026</span>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                  ⚡
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Watt Saver</h4>
                  <span className="text-[10px] text-slate-500 font-semibold">Earned Feb 2026</span>
                </div>
              </div>

              <div className="bg-sky-50 border border-sky-200 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold">
                  💧
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Water Guardian</h4>
                  <span className="text-[10px] text-slate-500 font-semibold">Earned Mar 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Green Impact Certificate Card */}
          <div className="bg-gradient-to-r from-slate-900 to-eco-950 text-white rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest border border-emerald-500/30">
                Official CSJMU Verification
              </span>
              <h3 className="text-xl font-extrabold mt-1">CSJMU Sustainability Contributor Certificate</h3>
              <p className="text-xs text-slate-400">Awarded for active participation in campus environmental drives.</p>
            </div>

            <button
              onClick={() => alert(`Certificate of Sustainability generated for ${activeUser.name}!`)}
              className="px-5 py-3 rounded-2xl bg-eco-600 hover:bg-eco-500 text-white font-extrabold text-xs transition-all shadow-lg flex items-center gap-2 shrink-0"
            >
              <Download className="w-4 h-4" /> Download Eco Certificate
            </button>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
