const express = require('express');
const router = express.Router();
const { createIssue, getIssues, getIssueById, updateIssueStatus } = require('../controllers/issueController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.post('/', authMiddleware, createIssue);
router.get('/', authMiddleware, getIssues);
router.get('/:id', authMiddleware, getIssueById);
router.put('/:id/status', [authMiddleware, adminMiddleware], updateIssueStatus);

module.exports = router;
