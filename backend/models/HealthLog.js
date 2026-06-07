const mongoose = require('mongoose');

const healthLogSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    date: {
        type: String, // YYYY-MM-DD
        required: true
    },
    mood: {
        type: String,
        enum: ['positive', 'neutral', 'stressed', 'sad', 'tired'],
        default: 'neutral'
    },
    notes: {
        type: String,
        trim: true
    },
    activities: [{
        name: String,
        completed: { type: Boolean, default: false }
    }],
    waterIntake: {
        type: Number, // in ml
        default: 0
    }
}, { timestamps: true });

// Ensure one log per user per day
healthLogSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('HealthLog', healthLogSchema);
