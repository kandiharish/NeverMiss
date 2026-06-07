const express = require('express');
const router = express.Router();
const { getFamilyMemberSummary } = require('../controllers/familyController');
const { requireAuth } = require('../middleware/authMiddleware');

// Route for family dashboard
router.get('/summary/:userId', requireAuth, getFamilyMemberSummary);

module.exports = router;
