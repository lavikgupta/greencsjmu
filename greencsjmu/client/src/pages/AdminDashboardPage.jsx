import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import IssueCard from '../components/IssueCard';
import { api } from '../services/api';
import { Shield, Users, AlertTriangle, CheckCircle, BarChart2, Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  // New activity form modal state
  const [showModal, setShowModal] = useState(false);
  const [actTitle, setActTitle] = useState('');
  const [actDesc, setActDesc] = useState('');
  const [actLoc, setActLoc] = useState('CSE Block');
  const [actDate, setActDate] = useState('2026-03-25');
  const [actPoints, setActPoints] = useState(25);
  const [actMsg, setActMsg] = useState('');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [resStats, resIssues] = await Promise.all([
        api.getAdminStats(),
        api.getIssues()
      ]);

      if (resStats.success) setStats(resStats.data);
      if (resIssues.success) setIssues(resIssues.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await api.updateIssueStatus(id, status);
      if (res.success) {
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateActivity = async (e) => {
    e.preventDefault();
    try {
      const res = await api.createActivity({
        title: actTitle,
        description: actDesc,
        location: actLoc,
        date: actDate,
        points: actPoints
      });
      if (res.success) {
        setActMsg('Activity created successfully!');
        setTimeout(() => {
          setShowModal(false);
          setActMsg('');
          setActTitle('');
          setActDesc('');
        }, 1200);
      }
    } catch (err) {
      setActMsg('Failed to create activity');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-slate-500 text-xs">
          Loading Admin Control Center...
        </div>
      </div>
    );
  }

  const { summary } = stats || {};

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <Sidebar />

        <main className="flex-1 space-y-6 min-w-0">
          <div className="bg-amber-500 text-white p-6 rounded-3xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5">
                <Shield className="w-7 h-7" />
                CSJMU Administrator Control Center
              </h1>
              <p className="text-xs text-amber-100 mt-1">
                Manage campus environmental issues, monitor SLA, and launch sustainability drives.
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2.5 rounded-xl bg-white text-amber-900 font-extrabold text-xs shadow hover:bg-amber-50 transition-colors flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" /> Create Green Activity
            </button>
          </div>

          {/* Admin Quick Overview Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Registered Users"
              value={summary?.totalUsers || 10}
              subtitle="Students & Faculty"
              icon={Users}
              color="emerald"
            />
            <StatCard
              title="Reported Issues"
              value={summary?.totalIssues || 10}
              subtitle={`${summary?.pendingIssues || 5} Pending`}
              icon={AlertTriangle}
              color="amber"
            />
            <StatCard
              title="SLA Resolution Rate"
              value={summary?.resolutionRate || '60%'}
              subtitle={`${summary?.resolvedIssues || 5} Tickets Resolved`}
              icon={CheckCircle}
              color="teal"
            />
            <StatCard
              title="Campus Green Score"
              value="78 / 100"
              subtitle="+5.4% vs last month"
              icon={BarChart2}
              color="purple"
            />
          </div>

          {/* Issues Ticket Management Console */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-lg">Active Environmental Tickets</h3>
              <Link to="/admin/issues" className="text-xs font-bold text-amber-600 hover:underline flex items-center gap-1">
                Manage All Issues <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {issues.slice(0, 4).map((issue) => (
                <IssueCard
                  key={issue._id || issue.ticketId}
                  issue={issue}
                  isAdmin={true}
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Modal for Creating Activity */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="font-extrabold text-slate-900 text-lg">Launch Campus Green Activity</h3>

            {actMsg && <p className="text-xs font-bold text-emerald-600 text-center">{actMsg}</p>}

            <form onSubmit={handleCreateActivity} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Activity Title</label>
                <input
                  type="text"
                  required
                  value={actTitle}
                  onChange={(e) => setActTitle(e.target.value)}
                  placeholder="e.g. Solar Energy Awareness Workshop"
                  className="w-full p-2.5 rounded-xl border text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={actDesc}
                  onChange={(e) => setActDesc(e.target.value)}
                  placeholder="Describe event..."
                  className="w-full p-2.5 rounded-xl border text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    required
                    value={actLoc}
                    onChange={(e) => setActLoc(e.target.value)}
                    className="w-full p-2.5 rounded-xl border text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={actDate}
                    onChange={(e) => setActDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Green Points Reward</label>
                <input
                  type="number"
                  required
                  value={actPoints}
                  onChange={(e) => setActPoints(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 font-bold text-white shadow"
                >
                  Create Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
