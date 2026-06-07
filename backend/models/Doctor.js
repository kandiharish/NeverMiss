const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    experience: { type: Number, required: true },
    rating: { type: Number, default: 4.5 },
    availability: [{ type: String }], // e.g. ["09:00", "10:00"]
    image: { type: String } // Placeholder URL
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
