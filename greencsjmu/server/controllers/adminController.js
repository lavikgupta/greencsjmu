const mongoose = require('mongoose');
const User = require('../models/User');
const Issue = require('../models/Issue');
const Activity = require('../models/Activity');
const SustainabilityData = require('../models/SustainabilityData');
const { memoryStore } = require('../seed/seedData');

const getAdminStatistics = async (req, res) => {
  try {
    let users = [];
    let issues = [];
    let activities = [];
    let telemetry = [];

    if (mongoose.connection.readyState === 1) {
      users = await User.find();
      issues = await Issue.find();
      activities = await Activity.find();
      telemetry = await SustainabilityData.find();
    } else {
      users = memoryStore.users;
      issues = memoryStore.issues;
      activities = memoryStore.activities;
      telemetry = memoryStore.sustainabilityData;
    }

    const totalUsers = users.length;
    const totalIssues = issues.length;
    const resolvedIssues = issues.filter(i => i.status === 'Resolved').length;
    const pendingIssues = issues.filter(i => i.status !== 'Resolved').length;
    const totalActivities = activities.length;

    const resolutionRate = totalIssues ? Math.round((resolvedIssues / totalIssues) * 100) : 0;

    const issuesByType = {
      Water: issues.filter(i => i.type === 'Water Leakage' || i.type === 'Water').length,
      Electricity: issues.filter(i => i.type === 'Electricity').length,
      Waste: issues.filter(i => i.type === 'Waste').length,
      Cleanliness: issues.filter(i => i.type === 'Cleanliness').length,
      Other: issues.filter(i => i.type === 'Other').length
    };

    const issuesByLocation = {
      'CSE Block': issues.filter(i => i.location === 'CSE Block').length,
      'Mechanical Block': issues.filter(i => i.location === 'Mechanical Block').length,
      'Hostel A': issues.filter(i => i.location === 'Hostel A').length,
      'Hostel B': issues.filter(i => i.location === 'Hostel B').length,
      'Library': issues.filter(i => i.location === 'Library').length
    };

    return res.json({
      success: true,
      data: {
        summary: {
          totalUsers,
          totalIssues,
          resolvedIssues,
          pendingIssues,
          resolutionRate: `${resolutionRate}%`,
          totalActivities,
          campusGreenScore: 78
        },
        issuesByType,
        issuesByLocation,
        sustainabilityOverview: {
          latestElectricity: telemetry.length ? telemetry[telemetry.length - 1].electricity : 12450,
          latestWater: telemetry.length ? telemetry[telemetry.length - 1].water : 8320,
          latestWaste: telemetry.length ? telemetry[telemetry.length - 1].waste : 325,
          co2ReducedTotal: telemetry.reduce((a, b) => a + (b.co2Reduction || 0), 0)
        }
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAdminStatistics };
