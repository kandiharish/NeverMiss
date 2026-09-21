const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/nevermiss';
        const conn = await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000
        });
        
        console.log(`✅ MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (error) {
        console.warn(`⚠️ MongoDB connection warning: ${error.message}`);
        console.warn(`👉 Ensure MongoDB is running locally or provide a valid MONGODB_URI in backend/.env`);
        if (process.env.NODE_ENV === 'production') {
            process.exit(1);
        }
    }
};

module.exports = connectDB;
