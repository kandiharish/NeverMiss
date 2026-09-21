const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// Demo specialists fallback
const DEMO_DOCTORS = [
    { _id: 'doc1', name: 'Dr. Sarah Johnson', specialty: 'Cardiology', availability: ['09:00 AM', '11:00 AM', '02:00 PM'] },
    { _id: 'doc2', name: 'Dr. Michael Chen', specialty: 'Neurology', availability: ['10:00 AM', '01:00 PM', '04:00 PM'] },
    { _id: 'doc3', name: 'Dr. Emily White', specialty: 'Therapy', availability: ['08:00 AM', '12:00 PM', '03:00 PM'] },
    { _id: 'doc4', name: 'Dr. Robert Miller', specialty: 'Orthopedic', availability: ['11:00 AM', '02:00 PM', '05:00 PM'] },
    { _id: 'doc5', name: 'Dr. Lisa Wang', specialty: 'General', availability: ['09:00 AM', '01:00 PM', '03:00 PM'] }
];

// @desc    Get all doctors
// @route   GET /api/appointments/doctors
const getDoctors = async (req, res, next) => {
    try {
        let doctors = await Doctor.find();
        
        // If empty, return a robust set of specialists for the demo
        if (doctors.length === 0) {
            doctors = DEMO_DOCTORS;
        }
        
        res.status(200).json({ success: true, data: doctors });
    } catch (error) {
        next(error);
    }
};

// @desc    Book an appointment
// @route   POST /api/appointments
const bookAppointment = async (req, res, next) => {
    try {
        const { doctorId, date, time, reason } = req.body;
        
        let doctor = null;
        if (mongoose.isValidObjectId(doctorId)) {
            doctor = await Doctor.findById(doctorId);
        } else {
            doctor = DEMO_DOCTORS.find(d => d._id === doctorId);
        }

        if (!doctor) {
            res.status(404);
            throw new Error('Doctor not found');
        }

        const appointment = await Appointment.create({
            userId: req.user?.uid || 'test-user-123',
            doctorId,
            doctorName: doctor.name,
            specialty: doctor.specialty,
            date,
            time,
            reason
        });

        res.status(201).json({ success: true, data: appointment });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user appointments
// @route   GET /api/appointments
const getUserAppointments = async (req, res, next) => {
    try {
        let appointments = await Appointment.find({ userId: req.user?.uid || 'test-user-123' }).sort({ date: 1, time: 1 });
        
        // If empty, return sample data for the demo
        if (appointments.length === 0) {
            appointments = [
                { _id: 'app1', doctorName: 'Dr. Sarah Johnson', specialty: 'Cardiology', date: '2026-05-10', time: '09:00 AM', status: 'confirmed' },
                { _id: 'app2', doctorName: 'Dr. Michael Chen', specialty: 'Neurology', date: '2026-05-15', time: '11:00 AM', status: 'confirmed' }
            ];
        }
        
        res.status(200).json({ success: true, data: appointments });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDoctors,
    bookAppointment,
    getUserAppointments
};
