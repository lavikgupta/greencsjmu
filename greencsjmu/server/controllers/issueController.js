const mongoose = require('mongoose');
const Issue = require('../models/Issue');
const User = require('../models/User');
const { memoryStore } = require('../seed/seedData');

const createIssue = async (req, res) => {
  try {
    const { type, location, description, priority = 'Medium', imageUrl = '' } = req.body;

    if (!type || !location || !description) {
      return res.status(400).json({ success: false, message: 'Type, location, and description are required' });
    }

    const ticketId = `ECO-${Math.floor(1000 + Math.random() * 9000)}`;
    const userId = req.user?.id;
    const userName = req.user?.name || 'Campus Resident';

    let newIssue;

    if (mongoose.connection.readyState === 1) {
      newIssue = await Issue.create({
        ticketId,
        userId,
        userName,
        type,
        location,
        description,
        priority,
        status: 'Submitted',
        imageUrl
      });

      // Award +10 Green Points to User
      await User.findByIdAndUpdate(userId, { $inc: { greenPoints: 10 } });
    } else {
      newIssue = {
        _id: `issue_${Date.now()}`,
        ticketId,
        userId,
        userName,
        type,
        location,
        description,
        priority,
        status: 'Submitted',
        imageUrl,
        createdAt: new Date()
      };
      memoryStore.issues.unshift(newIssue);

      const memUser = memoryStore.users.find(u => u._id.toString() === userId?.toString());
      if (memUser) {
        memUser.greenPoints = (memUser.greenPoints || 0) + 10;
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Issue reported successfully! You earned +10 Green Points.',
      pointsAwarded: 10,
      data: newIssue
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getIssues = async (req, res) => {
  try {
    let issues = [];
    if (mongoose.connection.readyState === 1) {
      issues = await Issue.find().sort({ createdAt: -1 });
    } else {
      issues = memoryStore.issues;
    }

    return res.json({
      success: true,
      count: issues.length,
      data: issues
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getIssueById = async (req, res) => {
  try {
    const { id } = req.params;
    let issue;

    if (mongoose.connection.readyState === 1) {
      issue = await Issue.findById(id) || await Issue.findOne({ ticketId: id });
    } else {
      issue = memoryStore.issues.find(i => i._id === id || i.ticketId === id);
    }

    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue ticket not found' });
    }

    return res.json({ success: true, data: issue });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateIssueStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['Submitted', 'Under Review', 'In Progress', 'Resolved'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: `Status must be one of: ${validStatuses.join(', ')}` });
    }

    let updatedIssue;
    if (mongoose.connection.readyState === 1) {
      updatedIssue = await Issue.findByIdAndUpdate(
        id,
        { status, updatedAt: new Date() },
        { new: true }
      );
    } else {
      updatedIssue = memoryStore.issues.find(i => i._id === id || i.ticketId === id);
      if (updatedIssue) {
        updatedIssue.status = status;
        updatedIssue.updatedAt = new Date();
      }
    }

    if (!updatedIssue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }

    return res.json({
      success: true,
      message: `Issue ticket status updated to ${status}`,
      data: updatedIssue
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createIssue, getIssues, getIssueById, updateIssueStatus };
