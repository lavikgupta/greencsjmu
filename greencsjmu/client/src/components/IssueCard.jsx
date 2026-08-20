import React from 'react';
import { AlertCircle, MapPin, Clock, CheckCircle2, RefreshCw, FileText } from 'lucide-react';

export default function IssueCard({ issue, onStatusUpdate, isAdmin = false }) {
  const priorityColors = {
    Low: 'bg-slate-100 text-slate-700 border-slate-300',
    Medium: 'bg-amber-50 text-amber-700 border-amber-300',
    High: 'bg-rose-50 text-rose-700 border-rose-300'
  };

  const statusBadges = {
    Submitted: 'bg-blue-50 text-blue-700 border-blue-200',
    'Under Review': 'bg-purple-50 text-purple-700 border-purple-200',
    'In Progress': 'bg-amber-50 text-amber-700 border-amber-200',
    Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-bold">
              {issue.ticketId}
            </span>
            <span className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${priorityColors[issue.priority] || priorityColors.Medium}`}>
              {issue.priority} Priority
            </span>
          </div>
          <h4 className="font-bold text-slate-900 text-base">{issue.type}</h4>
        </div>

        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusBadges[issue.status] || statusBadges.Submitted}`}>
          {issue.status}
        </span>
      </div>

      <p className="text-slate-600 text-xs leading-relaxed">{issue.description}</p>

      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 font-medium text-slate-700">
            <MapPin className="w-3.5 h-3.5 text-eco-600" /> {issue.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {new Date(issue.createdAt || Date.now()).toLocaleDateString()}
          </span>
        </div>

        {isAdmin && onStatusUpdate && (
          <div className="flex items-center gap-1.5">
            <select
              value={issue.status}
              onChange={(e) => onStatusUpdate(issue._id || issue.ticketId, e.target.value)}
              className="text-xs border border-slate-300 rounded-lg px-2 py-1 bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-eco-500"
            >
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
}
