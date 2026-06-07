const express = require('express');
const router = express.Router();
const { chatWithCompanion } = require('../controllers/wellnessController');
const { requireAuth } = require('../middleware/authMiddleware');

// Route for the emotional wellness chatbot
router.post('/chat', requireAuth, chatWithCompanion);

module.exports = router;
