const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userName: {
    type: String,
    default: 'Campus Resident'
  },
  type: {
    type: String,
    enum: ['Waste', 'Water Leakage', 'Electricity', 'Cleanliness', 'Other'],
    required: true
  },
  location: {
    type: String,
    enum: ['CSE Block', 'Mechanical Block', 'Electrical Block', 'Library', 'Hostel A', 'Hostel B', 'Administrative Block', 'Sports Ground', 'Main Gate', 'Other'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Submitted', 'Under Review', 'In Progress', 'Resolved'],
    default: 'Submitted'
  },
  imageUrl: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Issue', issueSchema);
