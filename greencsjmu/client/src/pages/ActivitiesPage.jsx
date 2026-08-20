import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import ActivityCard from '../components/ActivityCard';
import { api } from '../services/api';
import { CalendarCheck, Sparkles } from 'lucide-react';

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const res = await api.getActivities();
      if (res.success) {
        setActivities(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <Sidebar />

        <main className="flex-1 space-y-6 min-w-0">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
                <CalendarCheck className="w-7 h-7 text-eco-600" />
                Sustainability Drives & Activities
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Participate in campus environmental events and earn +15 to +30 Green Points per activity!
              </p>
            </div>

            <div className="px-3 py-1.5 rounded-full bg-eco-50 text-eco-800 border border-eco-200 text-xs font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-eco-600" />
              <span>Earn Badges & Boost Rank</span>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-500 text-xs">Loading campus activities...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activities.map((act) => (
                <ActivityCard key={act._id} activity={act} onJoined={fetchActivities} />
              ))}
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
