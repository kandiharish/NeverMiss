const responses = [
    // --- MEDICATION & FOOD ---
    {
        keywords: ['medicine', 'lunch', 'food', 'empty stomach', 'ate'],
        answer: "I understand you've taken your medicine but haven't eaten lunch. For many medications, an empty stomach can cause irritation. If your medicine specifically requires food, try to have a small snack (like a cracker or piece of fruit) immediately. Always check your prescription label for 'Take with food' instructions."
    },
    {
        keywords: ['medicine', 'vomit', 'threw up', 'nausea'],
        answer: "Feeling like vomiting after medicine can be tough. If you threw up within 15-30 minutes of taking the pill, it may not have been absorbed. However, DO NOT take another dose without consulting your doctor, as some medicines absorb quickly. Sip some ginger tea or cold water to settle your stomach."
    },
    {
        keywords: ['why', 'useful', 'benefit', 'purpose', 'medicine'],
        answer: "Every medication in your schedule serves a clinical purpose—whether it's managing blood pressure, regulating sugar, or preventing infection. Consistency is key because missing even one dose can disrupt the 'steady state' your body needs for the treatment to be effective. You're doing great by staying on top of it!"
    },
    {
        keywords: ['missed', 'forgot', 'late', 'dose'],
        answer: "If you missed a dose, take it as soon as you remember. However, if it's almost time for your next dose, skip the missed one and continue your regular schedule. Never 'double up' on doses to catch up, as this can lead to toxicity."
    },

    // --- EMOTIONAL WELLNESS ---
    {
        keywords: ['stress', 'overwhelmed', 'pressure', 'busy'],
        answer: "I can feel the weight you're carrying. Stress isn't just in your head; it affects your physical recovery too. Take 5 minutes right now for a 'square breath' (inhale 4s, hold 4s, exhale 4s, hold 4s). Your health is more important than your to-do list."
    },
    {
        keywords: ['depressed', 'low', 'sad', 'unhappy', 'lonely'],
        answer: "I'm so sorry you're feeling this way. Please know that your feelings are valid, and you don't have to carry this alone. NeverMiss is here for you, but reaching out to a human friend or a professional can make a world of difference. You are valuable."
    },
    {
        keywords: ['anxious', 'panic', 'scared', 'worry'],
        answer: "Panic can feel like a physical weight. Try the 5-4-3-2-1 technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you can taste. Ground yourself in the present moment. I'm right here with you."
    },

    // --- PHYSICAL SYMPTOMS ---
    {
        keywords: ['headache', 'dizzy', 'spinning', 'lightheaded'],
        answer: "Dizziness or headaches can sometimes be side effects of new medications or a sign of dehydration. Sit down immediately to avoid falls. Drink a full glass of water and rest in a cool, dark room. If it persists, let your caregiver know via the app."
    },
    {
        keywords: ['tired', 'sleepy', 'fatigue', 'exhausted'],
        answer: "Fatigue is your body's way of asking for recovery time. Ensure you're getting at least 7-8 hours of sleep. Some medications also cause drowsiness as a side effect. Listen to your body and allow yourself to rest without guilt."
    },
    {
        keywords: ['water', 'hydrate', 'thirst', 'dry mouth'],
        answer: "Staying properly hydrated is essential when taking medications, as your kidneys need water to process them efficiently. Aim for 8-10 glasses (about 2-2.5 liters) of water daily unless your doctor has placed you on a fluid restriction."
    },
    {
        keywords: ['sleep', 'insomnia', 'night', 'awake'],
        answer: "Good sleep is vital for cell repair and immune defense. Try to avoid blue-light screens 30 minutes before bed, keep your room cool and dark, and avoid heavy meals or caffeine late in the evening. If a medication is keeping you awake, ask your physician if it can be taken in the morning."
    },
    {
        keywords: ['exercise', 'workout', 'gym', 'active'],
        answer: "Light to moderate activity like a 20-30 minute brisk walk promotes healthy blood flow and elevates mood endorphins. If you are starting a new medication, begin gently and avoid heavy exertion if you experience lightheadedness or fatigue."
    },
    {
        keywords: ['fever', 'temperature', 'chills'],
        answer: "For a mild fever, stay well hydrated and rest. Over-the-counter medications like Paracetamol can help reduce discomfort. If your temperature exceeds 102°F (38.9°C) or lasts more than 48 hours, consult your physician promptly."
    }
];

const getBestResponse = (message) => {
    if (!message || typeof message !== 'string') return null;
    const msg = message.toLowerCase();

    // Check specific high-priority user scenarios
    if (msg.includes('medicine') && (msg.includes('lunch') || msg.includes('eat') || msg.includes('empty stomach'))) {
        return responses[0].answer;
    }
    if (msg.includes('vomit') || msg.includes('nausea') || msg.includes('threw up')) {
        return responses[1].answer;
    }
    if (msg.includes('why') && msg.includes('medicine')) {
        return responses[2].answer;
    }
    if (msg.includes('missed') || msg.includes('forgot') || msg.includes('skip')) {
        return responses[3].answer;
    }
    if (msg.includes('stress') || msg.includes('overwhelmed') || msg.includes('burnout')) {
        return responses[4].answer;
    }
    if (msg.includes('depres') || msg.includes('low') || msg.includes('sad') || msg.includes('lonely')) {
        return responses[5].answer;
    }
    if (msg.includes('anxious') || msg.includes('panic') || msg.includes('worry')) {
        return responses[6].answer;
    }

    // Keyword matching across all categories
    for (const item of responses) {
        if (item.keywords.some(k => msg.includes(k))) {
            return item.answer;
        }
    }

    return null; // Fall back to AI or rule-based analyzer
};

module.exports = { getBestResponse };
