const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');
const Doctor = require('./models/Doctor');

// Initialize app
const app = express();

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use(cors()); // Allow cross-origin requests from frontend
app.use(helmet()); // Add security headers

// Routes
app.use('/api/medications', require('./routes/medicationRoutes'));
app.use('/api/wellness', require('./routes/wellnessRoutes'));
app.use('/api/family', require('./routes/familyRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));

// Basic Health Check Route
app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'Welcome to the NeverMiss API. The server is running securely!' });
});

// Error Handling Middleware (must be after routes)
app.use(errorHandler);

// Seed Doctors if needed
const seedDoctors = async () => {
    try {
        const count = await Doctor.countDocuments();
        if (count === 0) {
            await Doctor.create([
                { name: 'Dr. Sarah Wilson', specialty: 'General Physician', experience: 12, availability: ['09:00', '10:00', '14:00'] },
                { name: 'Dr. James Miller', specialty: 'Cardiologist', experience: 15, availability: ['11:00', '15:00', '16:00'] },
                { name: 'Dr. Emily Chen', specialty: 'Neurologist', experience: 10, availability: ['10:00', '11:00', '13:00'] }
            ]);
            console.log('✅ Seeded initial doctor data');
        }
    } catch (err) {
        console.warn('⚠️ Doctor seeding skipped or database pending:', err.message);
    }
};

// Start Server
const PORT = process.env.PORT || 5000;
const startServer = async () => {
    await connectDB();
    await seedDoctors();
    app.listen(PORT, () => {
        console.log(`🚀 Server is successfully running on port ${PORT}`);
    });
};

startServer();

