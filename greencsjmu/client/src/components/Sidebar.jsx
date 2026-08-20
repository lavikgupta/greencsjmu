import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  AlertTriangle,
  ClipboardList,
  CalendarCheck,
  Trophy,
  User,
  Shield,
  BarChart3,
  CheckSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { isAdmin } = useAuth();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/ai-assistant', label: 'AI Eco Assistant', icon: Bot, badge: 'AI' },
    { to: '/report-issue', label: 'Report Issue', icon: AlertTriangle },
    { to: '/issues', label: 'Issue Tracker', icon: ClipboardList },
    { to: '/activities', label: 'Green Activities', icon: CalendarCheck },
    { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { to: '/profile', label: 'My Profile', icon: User }
  ];

  const adminItems = [
    { to: '/admin', label: 'Admin Dashboard', icon: Shield },
    { to: '/admin/issues', label: 'Manage Issues', icon: CheckSquare },
    { to: '/admin/analytics', label: 'Campus Analytics', icon: BarChart3 }
  ];

  return (
    <aside className="w-64 shrink-0 hidden md:block">
      <div className="sticky top-20 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-6">
        <div>
          <h4 className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Campus Ecosystem
          </h4>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-sm transition-all ${
                      isActive
                        ? 'bg-eco-600 text-white shadow-md shadow-eco-600/20 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-700">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {isAdmin && (
          <div className="pt-4 border-t border-slate-100">
            <h4 className="px-3 text-[11px] font-bold uppercase tracking-wider text-amber-600 mb-2">
              Admin Command
            </h4>
            <nav className="space-y-1">
              {adminItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all ${
                        isActive
                          ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20 font-semibold'
                          : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </aside>
  );
}
