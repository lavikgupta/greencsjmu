import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import GreenScoreGauge from '../components/GreenScoreGauge';
import CampusHeatmap from '../components/CampusHeatmap';
import ActivityCard from '../components/ActivityCard';
import IssueCard from '../components/IssueCard';
import { api } from '../services/api';
import { Zap, Droplets, Trash2, Award, Trophy, Users, Leaf, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.getDashboard();
      if (res.success) {
        setData(res.data);
      } else {
        setError(res.message || 'Failed to load dashboard data');
      }
    } catch (err) {
      setError('Error connecting to backend server.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 border-4 border-eco-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-slate-600 font-semibold text-sm">Loading CSJMU Telemetry Dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  const { greenScore, cards, userSummary, telemetryCharts, recentActivities, recentIssues } = data || {};

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <Sidebar />

        <main className="flex-1 space-y-8 min-w-0">
          {/* Welcome Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                CSJMU Sustainable Campus Dashboard 🌿
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Real-time IoT telemetry, carbon footprint tracking & gamified green rewards.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/ai-assistant"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-md flex items-center gap-2"
              >
                <span>Launch AI Eco Bot</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              </Link>
            </div>
          </div>

          {/* Green Score Gauge Component */}
          <GreenScoreGauge
            score={greenScore?.current || 78}
            previous={greenScore?.previous || 74}
            improvement={greenScore?.improvement || 5.4}
            breakdown={greenScore?.breakdown}
          />

          {/* Key Metric Stat Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Electricity Usage"
              value={cards?.electricity?.value || '12,450 kWh'}
              subtitle="CSJMU Main Grid"
              icon={Zap}
              color="amber"
              trend={{ isPositive: true, value: '4.2%' }}
            />
            <StatCard
              title="Water Consumption"
              value={cards?.water?.value || '8,320 L'}
              subtitle="Campus Supply Tanks"
              icon={Droplets}
              color="blue"
              trend={{ isPositive: true, value: '2.8%' }}
            />
            <StatCard
              title="Waste Generated"
              value={cards?.waste?.value || '325 kg'}
              subtitle="Daily Segregated Waste"
              icon={Trash2}
              color="emerald"
              trend={{ isPositive: true, value: '6.1%' }}
            />
            <StatCard
              title="My Green Points"
              value={`${userSummary?.greenPoints || 240} Pts`}
              subtitle={`Current Rank: #${userSummary?.currentRank || 1}`}
              icon={Award}
              color="teal"
            />
          </div>

          {/* Interactive Campus Eco Heatmap */}
          <CampusHeatmap />

          {/* Telemetry Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Electricity Consumption Over Time (kWh)"
              subtitle="30-Day IoT Telemetry readings"
              data={telemetryCharts}
              dataKey="electricity"
              color="#f59e0b"
              type="area"
              unit="kWh"
            />
            <ChartCard
              title="Water Usage Trends (Liters)"
              subtitle="Daily water consumption per block"
              data={telemetryCharts}
              dataKey="water"
              color="#0284c7"
              type="area"
              unit="L"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Daily Waste Generation (kg)"
              subtitle="Solid waste collected across hostels & cafeteria"
              data={telemetryCharts}
              dataKey="waste"
              color="#16a34a"
              type="bar"
              unit="kg"
            />
            <ChartCard
              title="CO2 Carbon Offset (kg)"
              subtitle="Calculated greenhouse gas reduction"
              data={telemetryCharts}
              dataKey="co2Reduction"
              color="#0d9488"
              type="area"
              unit="kg"
            />
          </div>

          {/* Recent Activities & Issue Tickets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Activities */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-lg">Upcoming Green Drives</h3>
                <Link to="/activities" className="text-xs font-bold text-eco-600 hover:underline flex items-center gap-1">
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {recentActivities?.slice(0, 2).map((activity) => (
                  <ActivityCard key={activity._id} activity={activity} />
                ))}
              </div>
            </div>

            {/* Recent Environmental Tickets */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-lg">Recent Environmental Issues</h3>
                <Link to="/issues" className="text-xs font-bold text-eco-600 hover:underline flex items-center gap-1">
                  View Tracker <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {recentIssues?.slice(0, 2).map((issue) => (
                  <IssueCard key={issue._id || issue.ticketId} issue={issue} />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
