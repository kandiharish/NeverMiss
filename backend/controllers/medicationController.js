const Medication = require('../models/Medication');

// Clinical Safety Knowledge Base
const getSafetyInsights = (medications) => {
    const names = medications.map(m => m.name.toLowerCase());
    const insights = {
        interactions: [],
        foodWarnings: [],
        lifestyleTips: [],
        exercises: [],
        dosAndDonts: []
    };

    // 1. DRUG-TO-DRUG INTERACTIONS
    if (names.includes('aspirin') && (names.includes('warfarin') || names.includes('clopidogrel'))) {
        insights.interactions.push("⚠️ DANGER: Multiple blood thinners detected. This significantly increases the risk of internal bleeding.");
    }
    if (names.includes('lisinopril') && names.includes('spironolactone')) {
        insights.interactions.push("⚠️ ALERT: Combining these blood pressure medications can dangerously increase potassium levels.");
    }
    if (names.includes('metformin') && names.includes('furosemide')) {
        insights.interactions.push("⚠️ MONITOR: Furosemide may interfere with blood sugar control while on Metformin.");
    }

    // 2. DRUG-TO-FOOD WARNINGS & DOS AND DON'TS
    medications.forEach(m => {
        const name = m.name.toLowerCase();
        
        // Statins
        if (name.includes('atorvastatin') || name.includes('simvastatin')) {
            insights.foodWarnings.push(`${m.name}: AVOID Grapefruit. It can spike medicine levels dangerously.`);
            insights.dosAndDonts.push(`DO: Take ${m.name} in the evening for maximum effectiveness.`);
            insights.dosAndDonts.push(`DON'T: Consume more than 2 alcoholic drinks daily while on statins.`);
        }
        
        // BP Meds
        if (name.includes('lisinopril') || name.includes('amlodipine')) {
            insights.foodWarnings.push(`${m.name}: Limit high-potassium foods like bananas and spinach.`);
            insights.lifestyleTips.push("BP Management: Reduce sodium intake below 2,300mg/day.");
            insights.exercises.push("Gentle Yoga: Focus on stress-reducing poses like Mountain Pose.");
            insights.dosAndDonts.push(`DO: Rise slowly from a sitting or lying position to avoid dizziness.`);
        }

        // Diabetes
        if (name.includes('metformin')) {
            insights.foodWarnings.push(`${m.name}: Take with a meal to reduce stomach upset.`);
            insights.lifestyleTips.push("Diabetes Care: Monitor your blood sugar regularly.");
            insights.exercises.push("15-min Post-Meal Walk: Helps regulate blood sugar levels.");
            insights.dosAndDonts.push("DO: Keep a source of fast-acting sugar (like glucose tabs) with you.");
        }

        // Pain/Inflammation
        if (name.includes('aspirin') || name.includes('ibuprofen')) {
            insights.foodWarnings.push(`${m.name}: Take with food or milk to protect your stomach lining.`);
            insights.dosAndDonts.push("DON'T: Take on an empty stomach to avoid gastric ulcers.");
        }
    });

    return insights;
};

// @desc    Get all medications for a user
// @route   GET /api/medications
const getMedications = async (req, res, next) => {
    try {
        const medications = await Medication.find({ userId: req.user?.uid || 'test-user-123' });
        const safetyInsights = getSafetyInsights(medications);
        
        res.status(200).json({ 
            success: true, 
            data: medications,
            safetyInsights 
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Add a new medication
// @route   POST /api/medications
const addMedication = async (req, res, next) => {
    try {
        const { name, dosage, scheduleTimes } = req.body;
        
        const medication = await Medication.create({
            userId: req.user?.uid || 'test-user-123',
            name,
            dosage,
            scheduleTimes
        });
        
        res.status(201).json({ success: true, data: medication });
    } catch (error) {
        // Handle MongoDB duplicate key error
        if (error.code === 11000) {
            res.status(400);
            return next(new Error('You already have a medication with this name.'));
        }
        next(error);
    }
};

// @desc    Mark medication as taken
// @route   PUT /api/medications/:id/taken
const markAsTaken = async (req, res, next) => {
    try {
        const medication = await Medication.findById(req.params.id);
        
        if (!medication) {
            res.status(404);
            throw new Error('Medication not found');
        }

        medication.lastTaken = new Date();
        medication.history.push({ takenAt: new Date(), status: 'taken' });
        
        await medication.save();
        res.status(200).json({ success: true, data: medication });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a medication
// @route   DELETE /api/medications/:id
const deleteMedication = async (req, res, next) => {
    try {
        const medication = await Medication.findByIdAndDelete(req.params.id);
        
        if (!medication) {
            res.status(404);
            throw new Error('Medication not found');
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};

// @desc    Snooze medication reminder
// @route   PUT /api/medications/:id/snooze
const snoozeMedication = async (req, res, next) => {
    try {
        const medication = await Medication.findById(req.params.id);
        
        if (!medication) {
            res.status(404);
            throw new Error('Medication not found');
        }

        // Snooze for 15 minutes
        const snoozeTime = new Date();
        snoozeTime.setMinutes(snoozeTime.getMinutes() + 15);
        
        medication.snoozeUntil = snoozeTime;
        await medication.save();
        
        res.status(200).json({ success: true, data: medication });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMedications,
    addMedication,
    markAsTaken,
    deleteMedication,
    snoozeMedication
};
