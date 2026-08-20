/**
 * Rule-Based Smart AI Recommendation Engine for CSJMU Campus Sustainability
 */

const generateAIRecommendation = ({ type, value = 0, location = 'Campus Wide', query = '' }) => {
  const queryLower = query.toLowerCase();
  
  // Detect intent from query text if type is missing or general
  let detectedType = type || 'general';
  if (queryLower.includes('electricity') || queryLower.includes('power') || queryLower.includes('energy') || queryLower.includes('light') || queryLower.includes('ac')) {
    detectedType = 'electricity';
  } else if (queryLower.includes('water') || queryLower.includes('leak') || queryLower.includes('tap') || queryLower.includes('pipe')) {
    detectedType = 'water';
  } else if (queryLower.includes('waste') || queryLower.includes('garbage') || queryLower.includes('plastic') || queryLower.includes('cleanliness')) {
    detectedType = 'waste';
  }

  let recommendation = '';
  let actionItems = [];
  let estimatedSavings = '';
  let confidence = '98%';

  if (detectedType === 'electricity') {
    const spikeText = value > 0 ? `increased by ${value}%` : 'showing high usage spikes';
    recommendation = `Electricity usage at ${location} is ${spikeText}. Immediate automated audit recommended:`;
    actionItems = [
      'Switch off unused desktop computers and smart boards in lab sections after 6 PM.',
      'Calibrate central AC thermostats to energy-efficient 24°C in CSE & Mech blocks.',
      'Deploy motion-sensor LED lighting in hallway corridors and restrooms.',
      'Schedule peak-hour power throttling for non-critical research lab equipment.'
    ];
    estimatedSavings = `Potential savings: ~${Math.round(value * 85 + 250)} kWh/month (${Math.round((value * 85 + 250) * 0.85)} kg CO2 reduction)`;
  } else if (detectedType === 'water') {
    const spikeText = value > 0 ? `surged by ${value}%` : 'exceeding daily baseline target';
    recommendation = `Water telemetry at ${location} ${spikeText}. Recommended mitigation workflow:`;
    actionItems = [
      'Conduct micro-leak detection audit on main supply lines and hostel flush tanks.',
      'Install low-flow aerators on lab taps to cut volumetric pressure loss by 35%.',
      'Deploy automated timer-based drip irrigation for botanical gardens and sports grounds.',
      'Recycle greywater from hostel washing areas for campus landscape maintenance.'
    ];
    estimatedSavings = `Potential savings: ~${Math.round(value * 120 + 850)} Liters/day`;
  } else if (detectedType === 'waste') {
    recommendation = `Solid waste accumulation at ${location} requires enhanced segregation protocol:`;
    actionItems = [
      'Install color-coded 3-bin segregation kiosks (Organic, Plastic, E-Waste) outside cafeteria.',
      'Launch student volunteer incentives (+15 Green Points) for daily waste auditing.',
      'Partner with CSJMU composting facility for food waste conversion from Hostels.',
      'Enforce single-use plastic ban across all university canteen stalls.'
    ];
    estimatedSavings = `Potential impact: ~45 kg waste diverted from landfill weekly`;
  } else {
    recommendation = `CSJMU Green AI System Diagnostic for ${location}:`;
    actionItems = [
      'Promote student participation in weekly sustainability drives.',
      'Maintain regular IoT sensor calibration across high-energy campus blocks.',
      'Optimize HVAC operational hours based on timetable occupancy data.',
      'Report environmental anomalies via the GreenCSJMU mobile issue tracker.'
    ];
    estimatedSavings = `Overall campus green score boost: +4.2 points`;
  }

  return {
    type: detectedType,
    location,
    value,
    recommendation,
    actionItems,
    estimatedSavings,
    confidence,
    timestamp: new Date().toISOString()
  };
};

module.exports = { generateAIRecommendation };
