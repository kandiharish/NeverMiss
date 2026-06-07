const HealthLog = require('../models/HealthLog');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { getBestResponse } = require('../utils/predefinedResponses');

// Rule-based NLP fallback for zero-cost Emotional Wellness Chatbot
const analyzeMoodLocal = (message) => {
    const msg = message.toLowerCase();
    const originalText = message;
    
    const isStudent = msg.includes('exam') || msg.includes('study') || msg.includes('college') || msg.includes('professor') || msg.includes('grades');
    const isITEmployee = msg.includes('deadline') || msg.includes('code') || msg.includes('manager') || msg.includes('office') || msg.includes('meeting') || msg.includes('sprint') || msg.includes('client');

    const points = [
        "1. Acknowledge your feelings: It's brave to admit you're feeling this way.",
        `2. Reflect on your situation: You mentioned "${originalText}", and that matters.`,
        "3. Focus on breath: Take three deep breaths—in for 4, hold for 4, out for 4.",
        isStudent ? "4. Academic Perspective: One exam or grade does not define your worth or future." : "4. Professional Boundary: Your work is important, but your health is your greatest asset.",
        "5. Physical Check-in: Drink a glass of water and notice any tension in your shoulders.",
        "6. Small Win: What is one tiny task you can complete right now to feel in control?",
        "7. Digital Detox: Consider stepping away from screens for 15 minutes.",
        "8. Nature Connection: If possible, look out a window or step outside for fresh air.",
        "9. Compassion: Speak to yourself as you would to a dear friend in this situation.",
        "10. Perspective: Remind yourself of one thing you're grateful for, no matter how small.",
        "11. Forward Motion: We will take this one step at a time, together."
    ];

    let response = points.join('\n');
    let moodCategory = 'neutral';

    if (msg.includes('stressed') || msg.includes('overwhelmed') || msg.includes('pressure')) {
        moodCategory = 'stressed';
    } else if (msg.includes('sad') || msg.includes('low') || msg.includes('lonely')) {
        moodCategory = 'low';
    } else if (msg.includes('happy') || msg.includes('great') || msg.includes('excited')) {
        moodCategory = 'positive';
        response = `That's wonderful news! I'm so glad to hear: "${originalText}". Keep this momentum going!\n\n1. Savor the moment.\n2. Share the joy.\n3. Stay present.`;
    }

    return { response, moodCategory };
};

// @desc    Send a message to the wellness companion
// @route   POST /api/wellness/chat
const chatWithCompanion = async (req, res, next) => {
    try {
        const { message } = req.body;
        if (!message) {
            res.status(400);
            throw new Error('Message is required');
        }

        let responseText = "";
        let moodCategory = "neutral";
        const apiKey = process.env.GOOGLE_AI_KEY;

        // 0. PREDEFINED KNOWLEDGE BASE CHECK (Priority)
        const predefined = getBestResponse(message);
        if (predefined) {
            responseText = predefined;
            // Simple mood detection for predefined
            const msg = message.toLowerCase();
            if (msg.includes('sad') || msg.includes('low') || msg.includes('depres')) moodCategory = 'low';
            else if (msg.includes('stress') || msg.includes('anxious')) moodCategory = 'stressed';
        } else if (apiKey) {
            // 1. HYBRID AI: Use Google Gemini if API Key is present
            try {
                const genAI = new GoogleGenerativeAI(apiKey);
                const model = genAI.getGenerativeModel({ 
                    model: "gemini-1.5-flash",
                    systemInstruction: "You are a compassionate, empathetic 'best friend' AI for NeverMiss, a healthcare app. Provide elongated, deeply supportive responses. Echo the user's input. If they seem like a student or IT employee, tailor advice for them. Keep it clinical yet warm."
                });

                const result = await model.generateContent(message);
                responseText = result.response.text();
                
                // Simple mood detection for AI response
                const msg = message.toLowerCase();
                if (msg.includes('sad') || msg.includes('low')) moodCategory = 'low';
                else if (msg.includes('stress') || msg.includes('anxious')) moodCategory = 'stressed';
                else if (msg.includes('happy') || msg.includes('good')) moodCategory = 'positive';
                
            } catch (aiError) {
                console.error("AI SDK Error, falling back to local:", aiError);
                const local = analyzeMoodLocal(message);
                responseText = local.response;
                moodCategory = local.moodCategory;
            }
        } else {
            // 2. FALLBACK: Use high-quality rule-based engine
            const local = analyzeMoodLocal(message);
            responseText = local.response;
            moodCategory = local.moodCategory;
        }

        // Persist mood to HealthLog
        const today = new Date().toISOString().split('T')[0];
        const userId = req.user?.uid || 'test-user-123';
        await HealthLog.findOneAndUpdate(
            { userId, date: today },
            { mood: moodCategory },
            { upsert: true }
        );

        res.status(200).json({
            success: true,
            data: {
                reply: responseText,
                detectedMood: moodCategory
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    chatWithCompanion
};

// No changes needed here, just removing the old code below
