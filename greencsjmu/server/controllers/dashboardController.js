const mongoose = require('mongoose');
const SustainabilityData = require('../models/SustainabilityData');
const User = require('../models/User');
const Activity = require('../models/Activity');
const Issue = require('../models/Issue');
const { memoryStore } = require('../seed/seedData');

const getDashboardData = async (req, res) => {
  try {
    let telemetry = [];
    let usersList = [];
    let activitiesList = [];
    let issuesList = [];

    if (mongoose.connection.readyState === 1) {
      telemetry = await SustainabilityData.find().sort({ date: 1 });
      usersList = await User.find();
      activitiesList = await Activity.find().sort({ createdAt: -1 });
      issuesList = await Issue.find().sort({ createdAt: -1 });
    } else {
      telemetry = memoryStore.sustainabilityData;
      usersList = memoryStore.users;
      activitiesList = memoryStore.activities;
      issuesList = memoryStore.issues;
    }

    // Calculate aggregated metrics
    const totalElectricity = telemetry.reduce((sum, d) => sum + (d.electricity || 0), 0);
    const totalWater = telemetry.reduce((sum, d) => sum + (d.water || 0), 0);
    const totalWaste = telemetry.reduce((sum, d) => sum + (d.waste || 0), 0);
    const totalCO2Reduced = telemetry.reduce((sum, d) => sum + (d.co2Reduction || 0), 0);

    // Green Score Weighted Algorithm
    // Target baselines: Elec ~12,500 kWh, Water ~8,500 L, Waste ~300 kg
    const currentElec = telemetry.length ? telemetry[telemetry.length - 1].electricity : 12450;
    const currentWater = telemetry.length ? telemetry[telemetry.length - 1].water : 8320;
    const currentWaste = telemetry.length ? telemetry[telemetry.length - 1].waste : 325;

    const elecScore = Math.max(0, Math.min(100, 100 - ((currentElec - 10000) / 10000) * 40));
    const waterScore = Math.max(0, Math.min(100, 100 - ((currentWater - 6000) / 6000) * 35));
    const wasteScore = Math.max(0, Math.min(100, 100 - ((currentWaste - 200) / 200) * 40));
    const partScore = 85; // % student active engagement
    const actScore = 90;  // activity completion index

    const campusGreenScore = Math.round(
      elecScore * 0.30 +
      waterScore * 0.25 +
      wasteScore * 0.20 +
      partScore * 0.15 +
      actScore * 0.10
    );

    const previousScore = 74;
    const improvementPct = Math.round(((campusGreenScore - previousScore) / previousScore) * 100);

    // Compute Current User Rank
    const sortedUsers = [...usersList].sort((a, b) => (b.greenPoints || 0) - (a.greenPoints || 0));
    const userIndex = sortedUsers.findIndex(u => u._id.toString() === req.user?.id?.toString());
    const userRank = userIndex !== -1 ? userIndex + 1 : 1;

    const currentUser = usersList.find(u => u._id.toString() === req.user?.id?.toString()) || {
      greenPoints: 240,
      greenScore: 84
    };

    return res.json({
      success: true,
      data: {
        greenScore: {
          current: campusGreenScore,
          previous: previousScore,
          improvement: improvementPct,
          breakdown: {
            electricityEfficiency: Math.round(elecScore),
            waterEfficiency: Math.round(waterScore),
            wasteManagement: Math.round(wasteScore),
            studentParticipation: partScore,
            greenActivities: actScore
          }
        },
        cards: {
          electricity: { value: currentElec.toLocaleString() + ' kWh', label: 'Electricity Consumption', total: totalElectricity },
          water: { value: currentWater.toLocaleString() + ' L', label: 'Water Usage', total: totalWater },
          waste: { value: currentWaste.toLocaleString() + ' kg', label: 'Waste Generated', total: totalWaste },
          co2Reduced: { value: (totalCO2Reduced || 1280).toLocaleString() + ' kg', label: 'CO2 Reduction' }
        },
        userSummary: {
          greenPoints: currentUser.greenPoints || 240,
          currentRank: userRank,
          totalUsers: usersList.length
        },
        telemetryCharts: telemetry,
        recentActivities: activitiesList.slice(0, 4),
        recentIssues: issuesList.slice(0, 5)
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDashboardData };
