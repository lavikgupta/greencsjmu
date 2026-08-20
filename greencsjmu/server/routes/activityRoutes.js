const express = require('express');
const router = express.Router();
const { getActivities, createActivity, joinActivity } = require('../controllers/activityController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', authMiddleware, getActivities);
router.post('/', [authMiddleware, adminMiddleware], createActivity);
router.post('/:id/join', authMiddleware, joinActivity);

module.exports = router;
