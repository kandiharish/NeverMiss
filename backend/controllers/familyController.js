const Medication = require('../models/Medication');
const HealthLog = require('../models/HealthLog');

// @desc    Get health summary for a family member
// @route   GET /api/family/summary/:userId
const getFamilyMemberSummary = async (req, res, next) => {
    try {
        const targetUserId = req.params.userId;
        
        // 1. Get medication adherence
        const meds = await Medication.find({ userId: targetUserId });
        const totalScheduled = meds.length;
        const today = new Date().toISOString().split('T')[0];
        
        const takenMeds = meds.filter(m => {
            if (!m.lastTaken) return false;
            return m.lastTaken.toISOString().split('T')[0] === today;
        });

        const missedMeds = meds.filter(m => {
            const isTaken = takenMeds.find(tm => tm._id.toString() === m._id.toString());
            // Logic: if current time is past any of the scheduleTimes and not taken
            const now = new Date();
            const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            const isPast = m.scheduleTimes.some(time => time < currentTime);
            return !isTaken && isPast;
        });

        // 2. Get User Details
        const User = require('../models/User');
        const user = await User.findOne({ uid: targetUserId });

        // 3. Get recent mood from HealthLog
        const log = await HealthLog.findOne({ userId: targetUserId, date: today });

        const summary = {
            userId: targetUserId,
            name: user?.name || 'Managed Patient',
            age: user?.dateOfBirth ? Math.floor((new Date() - new Date(user.dateOfBirth)) / 31557600000) : '--',
            gender: user?.gender || '--',
            bloodGroup: user?.bloodGroup || '--',
            status: missedMeds.length > 0 ? 'Action Required' : (takenMeds.length === totalScheduled ? 'Healthy' : 'Active'),
            medicationProgress: totalScheduled > 0 ? Math.round((takenMeds.length / totalScheduled) * 100) : 100,
            missedMedicationsCount: missedMeds.length,
            missedMedications: missedMeds.map(m => m.name),
            recentMood: log?.mood || 'neutral',
            medications: meds 
        };

        res.status(200).json({ success: true, data: summary });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getFamilyMemberSummary
};
