const express = require('express');
const router = express.Router();
const { getMedications, addMedication, markAsTaken, deleteMedication, snoozeMedication } = require('../controllers/medicationController');
const { requireAuth } = require('../middleware/authMiddleware');

router.route('/')
    .get(requireAuth, getMedications)
    .post(requireAuth, addMedication);

router.route('/:id')
    .delete(requireAuth, deleteMedication);

router.route('/:id/taken')
    .put(requireAuth, markAsTaken);

router.route('/:id/snooze')
    .put(requireAuth, snoozeMedication);

module.exports = router;
