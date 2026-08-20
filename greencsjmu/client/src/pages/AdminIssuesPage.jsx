import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import IssueCard from '../components/IssueCard';
import { api } from '../services/api';
import { CheckSquare, Filter } from 'lucide-react';

export default function AdminIssuesPage() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      setLoading(true);
      const res = await api.getIssues();
      if (res.success) setIssues(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await api.updateIssueStatus(id, status);
      if (res.success) fetchIssues();
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = issues.filter(i => filterStatus === 'All' || i.status === filterStatus);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <Sidebar />

        <main className="flex-1 space-y-6 min-w-0">
          <div className="bg-amber-500 text-white p-6 rounded-3xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5">
                <CheckSquare className="w-7 h-7" />
                Environmental Ticket Management Console
              </h1>
              <p className="text-xs text-amber-100 mt-1">
                Change ticket resolution status to track campus maintenance progress.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-amber-900 bg-white/90 px-3 py-1.5 rounded-xl">
              <Filter className="w-4 h-4" /> Filter Status:
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-transparent font-bold focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Submitted">Submitted</option>
                <option value="Under Review">Under Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-500 text-xs">Loading tickets...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((issue) => (
                <IssueCard
                  key={issue._id || issue.ticketId}
                  issue={issue}
                  isAdmin={true}
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
