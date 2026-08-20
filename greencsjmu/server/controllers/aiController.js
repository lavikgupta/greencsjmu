const { generateAIRecommendation } = require('../services/aiRecommendationEngine');
const Recommendation = require('../models/Recommendation');
const mongoose = require('mongoose');

const getRecommendation = async (req, res) => {
  try {
    const { type, value, location, query } = req.body;

    const result = generateAIRecommendation({ type, value, location, query });

    if (mongoose.connection.readyState === 1) {
      await Recommendation.create({
        type: result.type,
        value: result.value,
        location: result.location,
        queryText: query || '',
        recommendation: result.recommendation,
        actionItems: result.actionItems,
        estimatedSavings: result.estimatedSavings
      });
    }

    return res.json({
      success: true,
      data: result
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getRecommendation };
