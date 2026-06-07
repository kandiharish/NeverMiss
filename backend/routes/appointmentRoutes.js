const express = require('express');
const router = express.Router();
const { getDoctors, bookAppointment, getUserAppointments } = require('../controllers/appointmentController');
const { requireAuth } = require('../middleware/authMiddleware');

router.get('/doctors', requireAuth, getDoctors);
router.route('/')
    .get(requireAuth, getUserAppointments)
    .post(requireAuth, bookAppointment);

module.exports = router;
