const mongoose = require('mongoose');
const User = require('../models/User');
const { memoryStore } = require('../seed/seedData');

const getUserProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    let user;

    if (mongoose.connection.readyState === 1) {
      user = await User.findById(userId).select('-password');
    } else {
      user = memoryStore.users.find(u => u._id.toString() === userId?.toString());
    }

    if (!user) {
      return res.status(404).json({ success: false, message: 'User profile not found' });
    }

    return res.json({
      success: true,
      data: user
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { name, department } = req.body;

    let updatedUser;

    if (mongoose.connection.readyState === 1) {
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { name, department },
        { new: true }
      ).select('-password');
    } else {
      updatedUser = memoryStore.users.find(u => u._id.toString() === userId?.toString());
      if (updatedUser) {
        if (name) updatedUser.name = name;
        if (department) updatedUser.department = department;
      }
    }

    return res.json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getLeaderboard = async (req, res) => {
  try {
    const { category = 'students' } = req.query; // 'students', 'departments', 'hostels'
    let users = [];

    if (mongoose.connection.readyState === 1) {
      users = await User.find().select('-password');
    } else {
      users = memoryStore.users;
    }

    if (category === 'departments') {
      const deptMap = {};
      users.forEach(u => {
        const dept = u.department || 'General Department';
        if (!deptMap[dept]) {
          deptMap[dept] = { name: dept, totalPoints: 0, userCount: 0, avgScore: 0 };
        }
        deptMap[dept].totalPoints += u.greenPoints || 0;
        deptMap[dept].userCount += 1;
        deptMap[dept].avgScore += u.greenScore || 78;
      });

      const deptList = Object.values(deptMap)
        .map(d => ({
          ...d,
          avgScore: Math.round(d.avgScore / d.userCount)
        }))
        .sort((a, b) => b.totalPoints - a.totalPoints)
        .map((d, index) => ({
          rank: index + 1,
          name: d.name,
          category: 'Department',
          greenPoints: d.totalPoints,
          greenScore: d.avgScore,
          membersCount: d.userCount
        }));

      return res.json({
        success: true,
        category: 'departments',
        data: deptList
      });
    } else if (category === 'hostels') {
      const hostelUsers = users.filter(u => (u.department || '').toLowerCase().includes('hostel'));
      const sortedHostels = hostelUsers
        .sort((a, b) => (b.greenPoints || 0) - (a.greenPoints || 0))
        .map((u, index) => ({
          rank: index + 1,
          name: u.department,
          studentName: u.name,
          greenPoints: u.greenPoints,
          greenScore: u.greenScore
        }));

      // Fallback pre-calculated hostel rankings if list is small
      const defaultHostels = [
        { rank: 1, name: 'Hostel A (Tagore Hall)', greenPoints: 920, greenScore: 89, membersCount: 145 },
        { rank: 2, name: 'Hostel B (Sarojini Hall)', greenPoints: 850, greenScore: 85, membersCount: 130 },
        { rank: 3, name: 'Hostel C (Kalam Hall)', greenPoints: 780, greenScore: 81, membersCount: 110 }
      ];

      return res.json({
        success: true,
        category: 'hostels',
        data: sortedHostels.length ? sortedHostels : defaultHostels
      });
    } else {
      // Students Leaderboard
      const studentLeaderboard = [...users]
        .filter(u => u.role === 'student')
        .sort((a, b) => (b.greenPoints || 0) - (a.greenPoints || 0))
        .map((u, index) => ({
          rank: index + 1,
          id: u._id,
          name: u.name,
          department: u.department,
          greenPoints: u.greenPoints,
          greenScore: u.greenScore,
          badges: u.badges || []
        }));

      return res.json({
        success: true,
        category: 'students',
        data: studentLeaderboard
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getUserProfile, updateUserProfile, getLeaderboard };
