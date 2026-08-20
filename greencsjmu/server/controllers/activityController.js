const mongoose = require('mongoose');
const Activity = require('../models/Activity');
const User = require('../models/User');
const Participation = require('../models/Participation');
const { memoryStore } = require('../seed/seedData');

const getActivities = async (req, res) => {
  try {
    let activities = [];
    if (mongoose.connection.readyState === 1) {
      activities = await Activity.find().sort({ createdAt: -1 });
    } else {
      activities = memoryStore.activities;
    }

    return res.json({
      success: true,
      count: activities.length,
      data: activities
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createActivity = async (req, res) => {
  try {
    const { title, description, category, location, date, points = 20 } = req.body;

    if (!title || !description || !location || !date) {
      return res.status(400).json({ success: false, message: 'Title, description, location, and date are required' });
    }

    let newActivity;
    if (mongoose.connection.readyState === 1) {
      newActivity = await Activity.create({
        title,
        description,
        category: category || 'General',
        location,
        date,
        points: Number(points),
        participantsCount: 0,
        participants: []
      });
    } else {
      newActivity = {
        _id: `activity_${Date.now()}`,
        title,
        description,
        category: category || 'General',
        location,
        date,
        points: Number(points),
        participantsCount: 0,
        participants: []
      };
      memoryStore.activities.unshift(newActivity);
    }

    return res.status(201).json({
      success: true,
      message: 'New sustainability activity created',
      data: newActivity
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const joinActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (mongoose.connection.readyState === 1) {
      const activity = await Activity.findById(id);
      if (!activity) {
        return res.status(404).json({ success: false, message: 'Activity not found' });
      }

      if (activity.participants.includes(userId)) {
        return res.status(400).json({ success: false, message: 'You have already joined this activity' });
      }

      activity.participants.push(userId);
      activity.participantsCount += 1;
      await activity.save();

      // Award points
      const pointsEarned = activity.points || 20;
      await User.findByIdAndUpdate(userId, { $inc: { greenPoints: pointsEarned } });

      await Participation.create({
        userId,
        activityId: activity._id,
        pointsEarned
      });

      return res.json({
        success: true,
        message: `Successfully joined ${activity.title}! Earned +${pointsEarned} Green Points.`,
        pointsEarned,
        data: activity
      });
    } else {
      // Memory Fallback Mode
      const activity = memoryStore.activities.find(a => a._id === id);
      if (!activity) {
        return res.status(404).json({ success: false, message: 'Activity not found' });
      }

      const hasJoined = activity.participants && activity.participants.includes(userId);
      if (hasJoined) {
        return res.status(400).json({ success: false, message: 'You have already joined this activity' });
      }

      if (!activity.participants) activity.participants = [];
      activity.participants.push(userId);
      activity.participantsCount = (activity.participantsCount || 0) + 1;

      const pointsEarned = activity.points || 20;
      const memUser = memoryStore.users.find(u => u._id.toString() === userId?.toString());
      if (memUser) {
        memUser.greenPoints = (memUser.greenPoints || 0) + pointsEarned;
      }

      return res.json({
        success: true,
        message: `Successfully joined ${activity.title}! Earned +${pointsEarned} Green Points.`,
        pointsEarned,
        data: activity
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getActivities, createActivity, joinActivity };
