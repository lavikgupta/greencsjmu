import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { api } from '../services/api';
import { Trophy, Award, Building, Users, Home, Medal } from 'lucide-react';

export default function LeaderboardPage() {
  const [category, setCategory] = useState('students');
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, [category]);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const res = await api.getLeaderboard(category);
      if (res.success) {
        setLeaderboard(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return <div className="w-7 h-7 rounded-full bg-amber-400 text-slate-900 font-black flex items-center justify-center text-xs shadow-md">1</div>;
    if (rank === 2) return <div className="w-7 h-7 rounded-full bg-slate-300 text-slate-900 font-black flex items-center justify-center text-xs shadow-md">2</div>;
    if (rank === 3) return <div className="w-7 h-7 rounded-full bg-amber-600 text-white font-black flex items-center justify-center text-xs shadow-md">3</div>;
    return <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-xs">#{rank}</div>;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <Sidebar />

        <main className="flex-1 space-y-6 min-w-0">
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-eco-950 text-white p-6 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5">
                <Trophy className="w-7 h-7 text-amber-400" />
                GreenCSJMU Eco Leaderboard
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Recognizing top sustainability champions across students, departments, and hostels.
              </p>
            </div>

            {/* Category Toggle Tabs */}
            <div className="flex bg-slate-800 p-1 rounded-2xl border border-slate-700 text-xs font-semibold">
              <button
                onClick={() => setCategory('students')}
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  category === 'students' ? 'bg-eco-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" /> Students
              </button>
              <button
                onClick={() => setCategory('departments')}
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  category === 'departments' ? 'bg-eco-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Building className="w-3.5 h-3.5" /> Departments
              </button>
              <button
                onClick={() => setCategory('hostels')}
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  category === 'hostels' ? 'bg-eco-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Home className="w-3.5 h-3.5" /> Hostels
              </button>
            </div>
          </div>

          {/* Leaderboard Table Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {loading ? (
              <div className="py-12 text-center text-slate-500 text-xs">Updating standings...</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                    <tr>
                      <th className="py-4 px-6">Rank</th>
                      <th className="py-4 px-6">Entity Name</th>
                      {category === 'students' && <th className="py-4 px-6">Department</th>}
                      <th className="py-4 px-6 text-right">Green Points</th>
                      <th className="py-4 px-6 text-right">Green Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {leaderboard.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-4 px-6 flex items-center gap-3 font-bold text-slate-800">
                          {getRankBadge(item.rank || idx + 1)}
                        </td>
                        <td className="py-4 px-6 font-bold text-slate-900 text-sm">
                          {item.name || item.studentName}
                        </td>
                        {category === 'students' && (
                          <td className="py-4 px-6 text-slate-600 font-semibold">{item.department}</td>
                        )}
                        <td className="py-4 px-6 text-right font-extrabold text-eco-700 text-sm">
                          {item.greenPoints} Pts
                        </td>
                        <td className="py-4 px-6 text-right font-black text-slate-800">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {item.greenScore || 78} / 100
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
