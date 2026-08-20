import React, { useState } from 'react';
import { Calendar, MapPin, Award, Users, CheckCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ActivityCard({ activity, onJoined }) {
  const { user, updateUserPoints } = useAuth();
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(() => {
    return activity.participants?.includes(user?.id) || false;
  });
  const [msg, setMsg] = useState('');

  const handleJoin = async () => {
    try {
      setJoining(true);
      const res = await api.joinActivity(activity._id);
      if (res.success) {
        setJoined(true);
        setMsg(`Joined! +${res.pointsEarned} Green Points`);
        updateUserPoints(res.pointsEarned || 20);
        if (onJoined) onJoined(activity._id);
      } else {
        setMsg(res.message || 'Already joined');
      }
    } catch (err) {
      setMsg('Error joining activity');
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
            {activity.category || 'Sustainability'}
          </span>
          <span className="flex items-center gap-1 text-xs font-extrabold text-eco-700 bg-eco-50 px-2.5 py-1 rounded-lg">
            <Award className="w-3.5 h-3.5" /> +{activity.points} Points
          </span>
        </div>

        <h4 className="font-bold text-slate-900 text-base">{activity.title}</h4>
        <p className="text-slate-600 text-xs mt-1 leading-relaxed">{activity.description}</p>
      </div>

      <div className="space-y-3 pt-3 border-t border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-eco-600" /> {activity.date}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-eco-600" /> {activity.location}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-eco-600" /> {activity.participantsCount || 0} Joined
          </span>
        </div>

        {joined ? (
          <div className="w-full py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4" /> Activity Joined (+{activity.points} Points)
          </div>
        ) : (
          <button
            onClick={handleJoin}
            disabled={joining}
            className="w-full py-2.5 rounded-xl bg-eco-600 hover:bg-eco-700 text-white font-semibold text-xs transition-all shadow-md shadow-eco-600/20 active:scale-98 disabled:opacity-50"
          >
            {joining ? 'Joining Event...' : 'Join Activity'}
          </button>
        )}

        {msg && <p className="text-[11px] font-semibold text-center text-emerald-600">{msg}</p>}
      </div>
    </div>
  );
}
