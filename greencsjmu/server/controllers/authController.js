const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');
const { memoryStore } = require('../seed/seedData');

const register = async (req, res) => {
  try {
    const { name, email, password, role = 'student', department = 'CSE Department' } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and password' });
    }

    const secret = process.env.JWT_SECRET || 'greencsjmu_super_secret_jwt_key_2026';

    if (mongoose.connection.readyState === 1) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'User with this email already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role,
        department,
        greenPoints: 100,
        greenScore: 78,
        badges: [{ name: 'New Eco Member', earnedAt: new Date(), icon: 'user-check' }]
      });

      const token = jwt.sign({ id: user._id, role: user.role, name: user.name, email: user.email }, secret, { expiresIn: '7d' });

      return res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          department: user.department,
          greenPoints: user.greenPoints,
          greenScore: user.greenScore,
          badges: user.badges
        }
      });
    } else {
      // Memory Store Fallback Mode
      const existingUser = memoryStore.users.find(u => u.email === email);
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'User with this email already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        _id: `user_${Date.now()}`,
        name,
        email,
        password: hashedPassword,
        role,
        department,
        greenPoints: 100,
        greenScore: 78,
        badges: [{ name: 'New Eco Member', earnedAt: new Date(), icon: 'user-check' }]
      };
      memoryStore.users.push(newUser);

      const token = jwt.sign({ id: newUser._id, role: newUser.role, name: newUser.name, email: newUser.email }, secret, { expiresIn: '7d' });

      return res.status(201).json({
        success: true,
        token,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          department: newUser.department,
          greenPoints: newUser.greenPoints,
          greenScore: newUser.greenScore,
          badges: newUser.badges
        }
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const secret = process.env.JWT_SECRET || 'greencsjmu_super_secret_jwt_key_2026';

    let user;
    if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ email });
    } else {
      user = memoryStore.users.find(u => u.email === email);
    }

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id, role: user.role, name: user.name, email: user.email }, secret, { expiresIn: '7d' });

    return res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        greenPoints: user.greenPoints,
        greenScore: user.greenScore,
        badges: user.badges
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { register, login };
