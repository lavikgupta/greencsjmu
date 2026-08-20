const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { initializeMemoryStore, seedMongoDB } = require('./seed/seedData');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const aiRoutes = require('./routes/aiRoutes');
const issueRoutes = require('./routes/issueRoutes');
const activityRoutes = require('./routes/activityRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/users', userRoutes);
app.use('/api/leaderboard', (req, res, next) => {
  req.url = '/leaderboard' + (req.url === '/' ? '' : req.url);
  userRoutes(req, res, next);
});
app.use('/api/admin', adminRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'GreenCSJMU - AI Powered Sustainable Campus',
    timestamp: new Date()
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Always initialize fallback store in advance
  await initializeMemoryStore();

  const isConnected = await connectDB();
  if (isConnected) {
    await seedMongoDB();
  }

  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🌿 GreenCSJMU Server active on port ${PORT}`);
    console.log(`🚀 API Base URL: http://localhost:${PORT}/api`);
    console.log(`====================================================`);
  });
};

startServer();
