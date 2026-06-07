const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    uid: {
        type: String, // Firebase UID
        required: true,
        unique: true,
        index: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ['patient', 'caregiver'],
        default: 'patient'
    },
    phone: { type: String },
    dateOfBirth: { type: Date },
    gender: { type: String, enum: ['male', 'female', 'other'] },
    address: { type: String },
    bloodGroup: { type: String },
    emergencyContact: {
        name: String,
        phone: String
    },
    linkedMembers: [{
        uid: String,
        name: String,
        role: String
    }],
    accessCode: {
        type: String,
        unique: true,
        sparse: true // Only for patients
    },
    patientId: {
        type: String,
        unique: true,
        sparse: true
    },
    age: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
