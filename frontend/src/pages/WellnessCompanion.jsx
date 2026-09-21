import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Send, Bot, User, Mic } from 'lucide-react';

const PREDEFINED_RESPONSES = [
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
    {
        keywords: ['stress', 'overwhelmed', 'pressure', 'busy'],
        answer: "I can feel the weight you're carrying. Stress isn't just in your head; it affects your physical recovery too. Take 5 minutes right now for a 'square breath' (inhale 4s, hold 4s, exhale 4s, hold 4s). Your health is more important than your to-do list."
    },
    {
        keywords: ['depressed', 'low', 'sad', 'unhappy', 'lonely', 'loneloy', 'loneli', 'lonel'],
        answer: "I'm so sorry you're feeling this way. Please know that your feelings are valid, and you don't have to carry this alone. NeverMiss is here for you, but reaching out to a human friend or a professional can make a world of difference. You are valuable."
    },
    {
        keywords: ['anxious', 'panic', 'scared', 'worry'],
        answer: "Panic can feel like a physical weight. Try the 5-4-3-2-1 technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you can taste. Ground yourself in the present moment. I'm right here with you."
    },
    {
        keywords: ['headache', 'dizzy', 'spinning', 'lightheaded'],
        answer: "Dizziness or headaches can sometimes be side effects of new medications or a sign of dehydration. Sit down immediately to avoid falls. Drink a full glass of water and rest in a cool, dark room. If it persists, let your caregiver know via the app."
    },
    {
        keywords: ['tired', 'sleepy', 'fatigue', 'exhausted'],
        answer: "Fatigue is your body's way of asking for recovery time. Ensure you're getting at least 7-8 hours of sleep. Some medications also cause drowsiness as a side effect. Listen to your body and allow yourself to rest without guilt."
    }
];

const getLocalResponse = (message) => {
    const msg = message.toLowerCase();
    
    // Check specific priority keywords first
    if (msg.includes('stress')) {
        return PREDEFINED_RESPONSES.find(r => r.keywords.includes('stress')).answer;
    }
    if (msg.includes('depres') || msg.includes('low') || msg.includes('sad') || msg.includes('lonel')) {
        return PREDEFINED_RESPONSES.find(r => r.keywords.includes('depressed')).answer;
    }
    if (msg.includes('anxious') || msg.includes('panic') || msg.includes('scared') || msg.includes('worry')) {
        return PREDEFINED_RESPONSES.find(r => r.keywords.includes('anxious')).answer;
    }
    if (msg.includes('medicine') && (msg.includes('lunch') || msg.includes('eat'))) {
        return PREDEFINED_RESPONSES[0].answer;
    }
    if (msg.includes('vomit') || msg.includes('nausea')) {
        return PREDEFINED_RESPONSES[1].answer;
    }

    // Default loop matching
    for (const item of PREDEFINED_RESPONSES) {
        if (item.keywords.some(k => msg.includes(k))) {
            return item.answer;
        }
    }

    // Fallback: rule-based guidelines
    const isStudent = msg.includes('exam') || msg.includes('study') || msg.includes('college') || msg.includes('professor') || msg.includes('grades');
    const isITEmployee = msg.includes('deadline') || msg.includes('code') || msg.includes('manager') || msg.includes('office') || msg.includes('meeting') || msg.includes('sprint') || msg.includes('client');

    const points = [
        "1. Acknowledge your feelings: It's brave to admit you're feeling this way.",
        `2. Reflect on your situation: You mentioned "${message}", and that matters.`,
        "3. Focus on breath: Take three deep breaths—in for 4, hold for 4, out for 4.",
        isStudent ? "4. Academic Perspective: One exam or grade does not define your worth or future." : (isITEmployee ? "4. Professional Boundary: Code and deadlines can wait; your health is your greatest asset." : "4. Life Balance: Take a pause to reset your mental focus."),
        "5. Physical Check-in: Drink a glass of water and notice any tension in your shoulders.",
        "6. Small Win: What is one tiny task you can complete right now to feel in control?",
        "7. Digital Detox: Consider stepping away from screens for 15 minutes.",
        "8. Nature Connection: If possible, look out a window or step outside for fresh air.",
        "9. Compassion: Speak to yourself as you would to a dear friend in this situation.",
        "10. Perspective: Remind yourself of one thing you're grateful for, no matter how small.",
        "11. Forward Motion: We will take this one step at a time, together."
    ];

    if (msg.includes('happy') || msg.includes('great') || msg.includes('excited') || msg.includes('good')) {
        return `That's wonderful news! I'm so glad to hear: "${message}". Keep this momentum going!\n\n1. Savor the moment.\n2. Share the joy.\n3. Stay present.`;
    }

    return points.join('\n');
};

const WellnessCompanion = () => {
    const { currentUser } = useAuth();
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your wellness companion. How are you feeling today?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const [isListening, setIsListening] = useState(false);

    const handleVoiceInput = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Your browser does not support voice input.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
        };

        recognition.start();
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, { id: Date.now(), text: userMsg, sender: 'user' }]);
        setIsLoading(true);

        try {
            const token = currentUser?.accessToken || 'mock-token-abc';
            const res = await axios.post('/api/wellness/chat', { message: userMsg }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data?.data?.reply) {
                setMessages(prev => [...prev, { id: Date.now(), text: res.data.data.reply, sender: 'bot' }]);
                setIsLoading(false);
                return;
            }
        } catch {
            // Fallback to offline rule-based response
        }

        setTimeout(() => {
            const reply = getLocalResponse(userMsg);
            setMessages(prev => [...prev, { id: Date.now(), text: reply, sender: 'bot' }]);
            setIsLoading(false);
        }, 500);
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-10rem)] flex flex-col bg-white rounded-3xl shadow-xl shadow-blue-100/30 border border-blue-50 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                        <Bot size={28} />
                    </div>
                    <div>
                        <h2 className="font-black text-xl tracking-tight text-white">Wellness AI</h2>
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-100">AI Specialist Online</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-white">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-300`}>
                        <div className={`flex gap-4 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${msg.sender === 'user' ? 'bg-slate-900 text-white' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
                                {msg.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
                            </div>
                            <div className={`px-6 py-4 rounded-3xl shadow-sm text-sm font-medium leading-relaxed ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-blue-50/50 text-slate-700 border border-blue-100/50 rounded-tl-none'}`}>
                                {msg.text}
                            </div>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start animate-in fade-in duration-300">
                        <div className="flex gap-4 max-w-[85%] flex-row">
                            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0 shadow-sm">
                                <Bot size={20} />
                            </div>
                            <div className="px-6 py-4 bg-blue-50/50 text-blue-400 border border-blue-100 shadow-sm rounded-3xl rounded-tl-none flex items-center gap-2">
                                <span className="text-xs font-bold uppercase tracking-widest">Analyzing Mood</span>
                                <div className="flex gap-1">
                                    <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce"></div>
                                    <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                    <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white border-t border-blue-50">
                <form onSubmit={handleSend} className="relative group">
                    <input 
                        type="text" 
                        placeholder="Type how you're feeling today..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="w-full pl-6 pr-28 py-4 bg-blue-50/30 border border-blue-100/50 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 font-medium placeholder:text-slate-400"
                        disabled={isLoading}
                    />
                    <div className="absolute right-2 top-2 bottom-2 flex gap-2">
                        <button 
                            type="button"
                            onClick={handleVoiceInput}
                            className={`px-4 rounded-xl flex items-center justify-center transition-all duration-300 ${isListening ? 'bg-blue-600 text-white animate-pulse' : 'bg-white text-slate-400 hover:text-blue-600'}`}
                            title="Voice Input"
                        >
                            <Mic size={20} />
                        </button>
                        <button 
                            type="submit" 
                            disabled={isLoading || !input.trim()}
                            className="px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-all duration-300 disabled:opacity-30 shadow-lg shadow-blue-900/10 hover:shadow-blue-500/20 active:scale-95"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </form>
                <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-4">
                    Secure AI Consultation • No Data Shared
                </p>
            </div>
        </div>
    );
};

export default WellnessCompanion;
