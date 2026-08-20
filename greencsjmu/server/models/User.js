const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['student', 'admin', 'faculty', 'staff'],
    default: 'student'
  },
  department: {
    type: String,
    required: true,
    default: 'CSE Department'
  },
  greenPoints: {
    type: Number,
    default: 100
  },
  greenScore: {
    type: Number,
    default: 78
  },
  badges: [{
    name: String,
    earnedAt: Date,
    icon: String
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
