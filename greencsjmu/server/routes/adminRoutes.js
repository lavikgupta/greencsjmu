const express = require('express');
const router = express.Router();
const { getAdminStatistics } = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/statistics', [authMiddleware, adminMiddleware], getAdminStatistics);

module.exports = router;
