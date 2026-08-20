import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import ChartCard from '../components/ChartCard';
import { api } from '../services/api';
import { BarChart3, PieChart, Shield, Zap, Droplets, Trash2 } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resStats, resDash] = await Promise.all([
        api.getAdminStats(),
        api.getDashboard()
      ]);

      if (resStats.success) setStats(resStats.data);
      if (resDash.success) setDashboardData(resDash.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-slate-500 text-xs">
          Loading Analytics...
        </div>
      </div>
    );
  }

  const { issuesByType, issuesByLocation, sustainabilityOverview } = stats || {};

  const typeData = Object.keys(issuesByType || {}).map((k) => ({
    date: k,
    count: issuesByType[k]
  }));

  const locationData = Object.keys(issuesByLocation || {}).map((k) => ({
    date: k,
    count: issuesByLocation[k]
  }));

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <Sidebar />

        <main className="flex-1 space-y-6 min-w-0">
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5">
                <BarChart3 className="w-7 h-7 text-amber-400" />
                CSJMU Institutional Analytics & IoT Intelligence
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Deep-dive diagnostic into campus electricity spikes, water telemetry, and ticket SLAs.
              </p>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold block">Latest Electricity Reading</span>
                <span className="text-xl font-black text-slate-900">{sustainabilityOverview?.latestElectricity || 12450} kWh</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-sky-50 text-sky-600">
                <Droplets className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold block">Latest Water Reading</span>
                <span className="text-xl font-black text-slate-900">{sustainabilityOverview?.latestWater || 8320} L</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold block">Latest Waste Daily Log</span>
                <span className="text-xl font-black text-slate-900">{sustainabilityOverview?.latestWaste || 325} kg</span>
              </div>
            </div>
          </div>

          {/* Issue Category & Location Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Reported Environmental Issues by Category"
              subtitle="Distribution of water leakage, electricity, waste, cleanliness"
              data={typeData}
              dataKey="count"
              color="#f59e0b"
              type="bar"
              unit="issues"
            />

            <ChartCard
              title="Environmental Issues by CSJMU Block Location"
              subtitle="Distribution across CSE, Mechanical, Hostels & Library"
              data={locationData}
              dataKey="count"
              color="#10b981"
              type="bar"
              unit="issues"
            />
          </div>

          {/* Full Telemetry Trends */}
          <ChartCard
            title="30-Day Campus Electricity Telemetry (kWh)"
            subtitle="IoT Sensor baseline readings across university main grid"
            data={dashboardData?.telemetryCharts || []}
            dataKey="electricity"
            color="#3b82f6"
            type="area"
            unit="kWh"
          />
        </main>
      </div>

      <Footer />
    </div>
  );
}
