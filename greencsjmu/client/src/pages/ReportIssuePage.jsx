import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, MapPin, Send, CheckCircle2, Award, ArrowRight } from 'lucide-react';

export default function ReportIssuePage() {
  const navigate = useNavigate();
  const locationState = useLocation().state;
  const { updateUserPoints } = useAuth();

  const [type, setType] = useState('Water Leakage');
  const [location, setLocation] = useState(locationState?.location || 'Hostel A');
  const [priority, setPriority] = useState('High');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const [loading, setLoading] = useState(false);
  const [submittedIssue, setSubmittedIssue] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('Please provide a brief description of the environmental issue.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.createIssue({ type, location, priority, description, imageUrl });
      if (res.success) {
        setSubmittedIssue(res.data);
        updateUserPoints(res.pointsAwarded || 10);
      } else {
        setError(res.message || 'Failed to submit issue');
      }
    } catch (err) {
      setError('Error connecting to backend server.');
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
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <AlertTriangle className="w-7 h-7 text-amber-500" />
              Report Environmental Issue
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Help maintain campus sustainability. Submitting an issue awards you +10 Green Points!
            </p>
          </div>

          {submittedIssue ? (
            <div className="bg-white rounded-3xl p-8 border border-emerald-200 shadow-lg text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h2 className="text-2xl font-extrabold text-slate-900">Environmental Ticket Created!</h2>

              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-4 py-1.5 rounded-full font-bold text-sm border border-emerald-200">
                <Award className="w-4 h-4 text-emerald-600" /> +10 Green Points Awarded!
              </div>

              <div className="max-w-md mx-auto bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Ticket ID:</span>
                  <span className="font-mono font-bold text-slate-900">{submittedIssue.ticketId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Issue Type:</span>
                  <span className="font-semibold text-slate-800">{submittedIssue.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Location:</span>
                  <span className="font-semibold text-slate-800">{submittedIssue.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Status:</span>
                  <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">
                    {submittedIssue.status}
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-3 pt-4">
                <button
                  onClick={() => setSubmittedIssue(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Report Another Issue
                </button>
                <button
                  onClick={() => navigate('/issues')}
                  className="px-5 py-2.5 rounded-xl bg-eco-600 hover:bg-eco-700 text-white font-bold text-xs flex items-center gap-2"
                >
                  Track All Tickets <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm max-w-2xl">
              {error && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Issue Category
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-eco-500 bg-white"
                    >
                      <option value="Water Leakage">Water Leakage</option>
                      <option value="Waste">Waste Accumulation</option>
                      <option value="Electricity">Electricity Waste</option>
                      <option value="Cleanliness">Cleanliness Drive</option>
                      <option value="Other">Other Environmental Issue</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Campus Location
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-eco-500 bg-white"
                    >
                      <option value="Hostel A">Hostel A</option>
                      <option value="Hostel B">Hostel B</option>
                      <option value="CSE Block">CSE Block</option>
                      <option value="Mechanical Block">Mechanical Block</option>
                      <option value="Electrical Block">Electrical Block</option>
                      <option value="Library">Library</option>
                      <option value="Administrative Block">Administrative Block</option>
                      <option value="Sports Ground">Sports Ground</option>
                      <option value="Main Gate">Main Gate</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Priority Level
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Low', 'Medium', 'High'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                          priority === p
                            ? p === 'High'
                              ? 'bg-rose-500 text-white border-rose-500'
                              : p === 'Medium'
                              ? 'bg-amber-500 text-white border-amber-500'
                              : 'bg-slate-700 text-white border-slate-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {p} Priority
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Issue Description
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the issue (e.g. Water leaking from pipe on 2nd floor Hostel A)..."
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-eco-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Optional Photo Link / URL
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-eco-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-eco-600 hover:bg-eco-700 text-white font-extrabold text-xs transition-all shadow-lg shadow-eco-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Submitting Ticket...' : 'Submit Issue & Claim +10 Points'} <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
