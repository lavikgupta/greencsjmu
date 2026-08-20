const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Issue = require('../models/Issue');
const Activity = require('../models/Activity');
const SustainabilityData = require('../models/SustainabilityData');

const sampleUsers = [
  {
    name: 'Aarav Sharma',
    email: 'student@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'CSE Department',
    greenPoints: 240,
    greenScore: 84,
    badges: [
      { name: 'Eco Ambassador', earnedAt: new Date('2026-01-15'), icon: 'award' },
      { name: 'Watt Saver', earnedAt: new Date('2026-02-10'), icon: 'zap' }
    ]
  },
  {
    name: 'Dr. Ramesh Gupta (Admin)',
    email: 'admin@csjmu.ac.in',
    password: 'admin123',
    role: 'admin',
    department: 'Administrative Block',
    greenPoints: 500,
    greenScore: 92,
    badges: [
      { name: 'Campus Green Pioneer', earnedAt: new Date('2025-11-01'), icon: 'shield-check' }
    ]
  },
  {
    name: 'Priya Verma',
    email: 'priya.verma@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'CSE Department',
    greenPoints: 310,
    greenScore: 88,
    badges: [{ name: 'Zero Waste Champion', earnedAt: new Date('2026-02-01'), icon: 'trash-2' }]
  },
  {
    name: 'Rohan Patel',
    email: 'rohan.patel@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'Mechanical Department',
    greenPoints: 190,
    greenScore: 79,
    badges: [{ name: 'Tree Guardian', earnedAt: new Date('2026-01-20'), icon: 'trees' }]
  },
  {
    name: 'Ananya Singh',
    email: 'ananya.singh@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'Electrical Department',
    greenPoints: 275,
    greenScore: 85,
    badges: [{ name: 'Solar Energy Enthusiast', earnedAt: new Date('2026-02-15'), icon: 'sun' }]
  },
  {
    name: 'Vikram Joshi',
    email: 'vikram.joshi@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'Hostel A',
    greenPoints: 160,
    greenScore: 72,
    badges: []
  },
  {
    name: 'Neha Saxena',
    email: 'neha.saxena@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'Hostel B',
    greenPoints: 210,
    greenScore: 81,
    badges: []
  },
  {
    name: 'Karan Malhotra',
    email: 'karan.m@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'Library Staff',
    greenPoints: 145,
    greenScore: 76,
    badges: []
  },
  {
    name: 'Siddharth Roy',
    email: 'siddharth.roy@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'Civil Engineering',
    greenPoints: 180,
    greenScore: 77,
    badges: []
  },
  {
    name: 'Divya Agarwal',
    email: 'divya.a@csjmu.ac.in',
    password: 'password123',
    role: 'student',
    department: 'CSE Department',
    greenPoints: 290,
    greenScore: 86,
    badges: []
  }
];

const sampleIssues = [
  {
    ticketId: 'ECO-9012',
    userName: 'Aarav Sharma',
    type: 'Water Leakage',
    location: 'Hostel A',
    description: 'Overhead water pipeline leaking near Room 204 causing continuous water waste.',
    priority: 'High',
    status: 'Submitted',
    createdAt: new Date('2026-03-01T10:15:00Z')
  },
  {
    ticketId: 'ECO-9011',
    userName: 'Priya Verma',
    type: 'Electricity',
    location: 'CSE Block',
    description: 'Lab 3 corridor lights remain switched on overnight despite empty rooms.',
    priority: 'Medium',
    status: 'Under Review',
    createdAt: new Date('2026-02-28T14:30:00Z')
  },
  {
    ticketId: 'ECO-9010',
    userName: 'Rohan Patel',
    type: 'Waste',
    location: 'Mechanical Block',
    description: 'Overflowing plastic waste bin outside workshop section.',
    priority: 'Medium',
    status: 'In Progress',
    createdAt: new Date('2026-02-27T09:00:00Z')
  },
  {
    ticketId: 'ECO-9009',
    userName: 'Ananya Singh',
    type: 'Cleanliness',
    location: 'Library',
    description: 'Scattered paper waste behind study area bookshelf #4.',
    priority: 'Low',
    status: 'Resolved',
    createdAt: new Date('2026-02-25T16:20:00Z')
  },
  {
    ticketId: 'ECO-9008',
    userName: 'Vikram Joshi',
    type: 'Water Leakage',
    location: 'Main Gate',
    description: 'Drip leakage from garden sprinkler supply tap.',
    priority: 'Low',
    status: 'Resolved',
    createdAt: new Date('2026-02-24T11:10:00Z')
  },
  {
    ticketId: 'ECO-9007',
    userName: 'Neha Saxena',
    type: 'Electricity',
    location: 'Hostel B',
    description: 'Faulty AC thermostat running continuously without auto-cutoff.',
    priority: 'High',
    status: 'In Progress',
    createdAt: new Date('2026-02-23T08:45:00Z')
  },
  {
    ticketId: 'ECO-9006',
    userName: 'Karan Malhotra',
    type: 'Waste',
    location: 'Administrative Block',
    description: 'Need segregated e-waste bins near computer server room.',
    priority: 'Medium',
    status: 'Submitted',
    createdAt: new Date('2026-02-22T13:00:00Z')
  },
  {
    ticketId: 'ECO-9005',
    userName: 'Divya Agarwal',
    type: 'Cleanliness',
    location: 'Sports Ground',
    description: 'Litter left post evening inter-department football tournament.',
    priority: 'High',
    status: 'Resolved',
    createdAt: new Date('2026-02-20T18:00:00Z')
  },
  {
    ticketId: 'ECO-9004',
    userName: 'Siddharth Roy',
    type: 'Electricity',
    location: 'Electrical Block',
    description: 'Solar micro-inverter monitoring display giving communication alert.',
    priority: 'Medium',
    status: 'Under Review',
    createdAt: new Date('2026-02-19T10:00:00Z')
  },
  {
    ticketId: 'ECO-9003',
    userName: 'Aarav Sharma',
    type: 'Other',
    location: 'CSE Block',
    description: 'Request for rooftop rainwater harvesting filter inspection.',
    priority: 'Low',
    status: 'Submitted',
    createdAt: new Date('2026-02-18T15:30:00Z')
  }
];

const sampleActivities = [
  {
    title: 'CSJMU Campus Tree Plantation Drive',
    description: 'Join faculty and students to plant 100+ native saplings near the CSJMU Botanical Corridor.',
    category: 'Plantation',
    location: 'CSJMU Botanical Corridor',
    date: '2026-03-05',
    points: 30,
    participantsCount: 42,
    status: 'Upcoming'
  },
  {
    title: 'Clean Campus & Plastic Segregation Drive',
    description: 'Campus-wide drive to collect and segregate recyclable plastic and paper waste.',
    category: 'Cleanliness',
    location: 'Student Activity Center',
    date: '2026-03-08',
    points: 20,
    participantsCount: 68,
    status: 'Upcoming'
  },
  {
    title: 'Energy Saving & Audit Week',
    description: 'Student audit team inspects lights, fans, and AC usage across CSE and Mechanical blocks.',
    category: 'Energy',
    location: 'CSE & Mech Blocks',
    date: '2026-03-12',
    points: 20,
    participantsCount: 29,
    status: 'Upcoming'
  },
  {
    title: 'Water Conservation Awareness Campaign',
    description: 'Interactive session on rainwater harvesting and fixing plumbing leakages in hostels.',
    category: 'Water',
    location: 'University Auditorium',
    date: '2026-03-18',
    points: 15,
    participantsCount: 85,
    status: 'Upcoming'
  },
  {
    title: 'Zero-Waste Cafeteria Challenge',
    description: 'Promote 100% compostable food packaging and zero food wastage during campus lunch hours.',
    category: 'Waste',
    location: 'Central Canteen',
    date: '2026-02-25',
    points: 25,
    participantsCount: 110,
    status: 'Completed'
  },
  {
    title: 'E-Waste Recycling Drive',
    description: 'Safe collection of old electronics, cables, batteries, and discarded hardware components.',
    category: 'E-Waste',
    location: 'Administrative Complex',
    date: '2026-02-15',
    points: 25,
    participantsCount: 54,
    status: 'Completed'
  }
];

// 30 days of temporal telemetry data for CSJMU campus
const sampleSustainabilityData = Array.from({ length: 30 }, (_, i) => {
  const dateObj = new Date();
  dateObj.setDate(dateObj.getDate() - (29 - i));
  const dateStr = dateObj.toISOString().split('T')[0];

  // Realistic seasonal / daily variance
  const electricity = Math.round(11000 + Math.sin(i * 0.5) * 1500 + Math.random() * 800);
  const water = Math.round(7500 + Math.cos(i * 0.4) * 1000 + Math.random() * 600);
  const waste = Math.round(280 + Math.sin(i * 0.3) * 50 + Math.random() * 30);
  const co2Reduction = Math.round(1100 + (30 - i) * 8 + Math.random() * 50);

  return {
    date: dateStr,
    electricity,
    water,
    waste,
    co2Reduction,
    location: 'CSJMU Main Campus'
  };
});

let memoryStore = {
  users: [],
  issues: [],
  activities: [],
  sustainabilityData: []
};

const initializeMemoryStore = async () => {
  const hashedUserPassword = await bcrypt.hash('password123', 10);
  const hashedAdminPassword = await bcrypt.hash('admin123', 10);

  memoryStore.users = sampleUsers.map((u, idx) => ({
    _id: `user_${idx + 1}`,
    ...u,
    password: u.role === 'admin' ? hashedAdminPassword : hashedUserPassword
  }));

  memoryStore.issues = sampleIssues.map((iss, idx) => ({
    _id: `issue_${idx + 1}`,
    userId: memoryStore.users[0]._id,
    ...iss
  }));

  memoryStore.activities = sampleActivities.map((act, idx) => ({
    _id: `activity_${idx + 1}`,
    ...act,
    participants: [memoryStore.users[0]._id, memoryStore.users[2]._id]
  }));

  memoryStore.sustainabilityData = sampleSustainabilityData.map((d, idx) => ({
    _id: `data_${idx + 1}`,
    ...d
  }));

  console.log('InMemory Fallback Store Initialized Successfully with Realistic CSJMU Demo Data!');
};

const seedMongoDB = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('MongoDB already seeded with data. Skipping duplicate seed.');
      return;
    }

    console.log('Seeding MongoDB database with CSJMU realistic demo records...');
    
    // Hash passwords
    const hashedUserPassword = await bcrypt.hash('password123', 10);
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);

    const usersToInsert = sampleUsers.map(u => ({
      ...u,
      password: u.role === 'admin' ? hashedAdminPassword : hashedUserPassword
    }));

    const createdUsers = await User.insertMany(usersToInsert);

    const issuesToInsert = sampleIssues.map(iss => ({
      ...iss,
      userId: createdUsers[0]._id
    }));
    await Issue.insertMany(issuesToInsert);

    const activitiesToInsert = sampleActivities.map(act => ({
      ...act,
      participants: [createdUsers[0]._id, createdUsers[2]._id]
    }));
    await Activity.insertMany(activitiesToInsert);

    await SustainabilityData.insertMany(sampleSustainabilityData);

    console.log('MongoDB Seed Completed Successfully!');
  } catch (error) {
    console.error('Error seeding MongoDB:', error.message);
  }
};

module.exports = {
  sampleUsers,
  sampleIssues,
  sampleActivities,
  sampleSustainabilityData,
  memoryStore,
  initializeMemoryStore,
  seedMongoDB
};
