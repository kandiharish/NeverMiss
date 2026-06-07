const mongoose = require('mongoose');

const medicationSchema = new mongoose.Schema({
    userId: {
        type: String, // From Firebase Auth
        required: true,
        index: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    dosage: {
        type: String,
        required: true
    },
    scheduleTimes: [{
        type: String, // Store as "HH:MM" (UTC)
        required: true
    }],
    lastTaken: {
        type: Date
    },
    history: [{
        takenAt: { type: Date, default: Date.now },
        status: { type: String, enum: ['taken', 'missed'], default: 'taken' }
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    snoozeUntil: {
        type: Date
    }
}, { timestamps: true });

module.exports = mongoose.model('Medication', medicationSchema);
