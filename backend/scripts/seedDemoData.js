require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Medication = require('../models/Medication');
const HealthLog = require('../models/HealthLog');
const connectDB = require('../config/db');

const seedDemoData = async () => {
    try {
        await connectDB();
        
        // Clear existing demo data
        await User.deleteMany({ uid: { $regex: /^mock-p/ } });
        await Medication.deleteMany({ userId: { $regex: /^mock-p/ } });
        await HealthLog.deleteMany({ userId: { $regex: /^mock-p/ } });

        console.log('--- SEEDING DEMO PATIENTS ---');

        // 1. Grandpa George (Healthy)
        const p1 = await User.create({
            uid: 'mock-p1-george',
            email: 'george@demo.com',
            name: 'Grandpa George',
            dateOfBirth: '1945-05-20',
            gender: 'male',
            bloodGroup: 'O+',
            role: 'patient',
            patientId: 'NM-GEORGE-101'
        });
        await Medication.create({
            userId: 'mock-p1-george',
            name: 'Amlodipine',
            dosage: '5mg',
            scheduleTimes: ['08:00'],
            lastTaken: new Date().toISOString() // Taken today
        });

        // 2. Sarah (Action Required)
        const p2 = await User.create({
            uid: 'mock-p2-sarah',
            email: 'sarah@demo.com',
            name: 'Sarah (Daughter)',
            dateOfBirth: '2015-10-12',
            gender: 'female',
            bloodGroup: 'B+',
            role: 'patient',
            patientId: 'NM-SARAH-202'
        });
        await Medication.create({
            userId: 'mock-p2-sarah',
            name: 'Paracetamol',
            dosage: '250mg',
            scheduleTimes: ['07:00'], // Past time
            lastTaken: null // Not taken
        });

        // 3. Robert (Active)
        const p3 = await User.create({
            uid: 'mock-p3-robert',
            email: 'robert@demo.com',
            name: 'Robert (Husband)',
            dateOfBirth: '1982-03-15',
            gender: 'male',
            bloodGroup: 'A-',
            role: 'patient',
            patientId: 'NM-ROBERT-303'
        });
        await Medication.create([
            {
                userId: 'mock-p3-robert',
                name: 'Metformin',
                dosage: '500mg',
                scheduleTimes: ['08:00'],
                lastTaken: new Date().toISOString()
            },
            {
                userId: 'mock-p3-robert',
                name: 'Multivitamin',
                dosage: '1 tab',
                scheduleTimes: ['14:00'], // Future time
                lastTaken: null
            }
        ]);

        console.log('✅ Demo Data Seeded Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedDemoData();
