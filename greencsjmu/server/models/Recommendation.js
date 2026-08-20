const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['electricity', 'water', 'waste', 'co2', 'general'],
    required: true
  },
  value: {
    type: Number,
    default: 0
  },
  location: {
    type: String,
    default: 'Campus Wide'
  },
  queryText: {
    type: String,
    default: ''
  },
  recommendation: {
    type: String,
    required: true
  },
  actionItems: [{
    type: String
  }],
  estimatedSavings: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Recommendation', recommendationSchema);
