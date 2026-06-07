const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, linkFamilyMember } = require('../controllers/profileController');
const { requireAuth } = require('../middleware/authMiddleware');

router.route('/')
    .get(requireAuth, getProfile)
    .put(requireAuth, updateProfile);

router.post('/link', requireAuth, linkFamilyMember);

module.exports = router;
