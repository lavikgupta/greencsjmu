const mongoose = require('mongoose');

const sustainabilityDataSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true
  },
  electricity: {
    type: Number,
    required: true // in kWh
  },
  water: {
    type: Number,
    required: true // in Liters
  },
  waste: {
    type: Number,
    required: true // in kg
  },
  co2Reduction: {
    type: Number,
    required: true // in kg
  },
  location: {
    type: String,
    default: 'Campus Wide'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('SustainabilityData', sustainabilityDataSchema);
