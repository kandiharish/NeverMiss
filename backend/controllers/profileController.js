const User = require('../models/User');

// @desc    Get current user profile
// @route   GET /api/profile
const getProfile = async (req, res, next) => {
    try {
        let user = await User.findOne({ uid: req.user.uid });
        
        // If user doesn't exist in MongoDB yet, create one using auth info
        if (!user) {
            user = await User.create({
                uid: req.user.uid,
                name: req.user.name || req.user.email.split('@')[0] || 'New User',
                email: req.user.email,
                role: 'patient',
                accessCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
                patientId: 'NM-PAT-' + Math.random().toString(36).substring(2, 6).toUpperCase()
            });
            console.log(`✅ Auto-created profile for: ${user.email}`);
        }

        // Get count of active medications
        const Medication = require('../models/Medication');
        const medCount = await Medication.countDocuments({ userId: req.user.uid });
        
        const userData = user.toObject();
        userData.medicationCount = medCount;
        
        res.status(200).json({ success: true, data: userData });
    } catch (error) {
        next(error);
    }
};

const updateProfile = async (req, res, next) => {
    try {
        console.log(`Updating profile for UID: ${req.user.uid}`);
        
        const updateData = { ...req.body };
        delete updateData._id;
        delete updateData.__v;
        delete updateData.uid;

        // Normalize role if provided
        if (updateData.role) updateData.role = updateData.role.toLowerCase();

        const user = await User.findOneAndUpdate(
            { uid: req.user.uid },
            { $set: updateData },
            { 
                returnDocument: 'after', 
                runValidators: true,
                upsert: true // Create if it doesn't exist for some reason
            }
        );

        console.log('✅ Profile saved successfully for:', user.email);
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.error('❌ Profile update failed:', error.message);
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'ID or Access Code already in use.' });
        }
        res.status(400).json({ success: false, message: error.message });
    }
};

const linkFamilyMember = async (req, res, next) => {
    try {
        const { patientId } = req.body;
        if (!patientId) {
            return res.status(400).json({ success: false, message: 'Patient ID is required.' });
        }

        // Find the patient with this ID
        const targetPatient = await User.findOne({ patientId });
        if (!targetPatient) {
            return res.status(404).json({ success: false, message: 'No patient found with this ID.' });
        }

        if (targetPatient.uid === req.user.uid) {
            return res.status(400).json({ success: false, message: 'You cannot link yourself.' });
        }

        // Add to the current user's linkedMembers
        const user = await User.findOneAndUpdate(
            { uid: req.user.uid },
            { 
                $addToSet: { 
                    linkedMembers: { 
                        uid: targetPatient.uid, 
                        name: targetPatient.name,
                        role: 'patient'
                    } 
                } 
            },
            { new: true }
        );

        res.status(200).json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProfile,
    updateProfile,
    linkFamilyMember
};
