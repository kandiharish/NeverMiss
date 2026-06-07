import React, { useState } from 'react';
import { Pill } from 'lucide-react';

const FeatureShowcase = () => {
  const [activeMood, setActiveMood] = useState(null);
  const [aiResponse, setAiResponse] = useState('');

  const handleMoodClick = (mood) => {
    setActiveMood(mood);
    const responses = {
      Stressed: "Take a slow, deep breath. NeverMiss can help you build a calming routine and track your stressors.",
      Tired: "Your body needs rest. I recommend setting a sleep reminder in NeverMiss to ensure you recover fully.",
      Happy: "That's wonderful! Maintaining this positive momentum is key to long-term health."
    };
    setAiResponse(responses[mood]);
  };

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Powerful Features, Simple Design</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
            Everything you need to manage your health with precision and peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-auto">
          {/* Feature 1: Adaptive Reminders - High Contrast Redesign */}
          <div className="md:col-span-12 lg:col-span-8 bento-card relative overflow-hidden rounded-[3rem] bg-slate-900 group min-h-[480px] flex items-center p-12">
            <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
              <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[120%] bg-blue-600 blur-[120px] rounded-full animate-pulse"></div>
              <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[80%] bg-indigo-600 blur-[100px] rounded-full" style={{ animationDelay: '2s' }}></div>
            </div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-widest mb-8">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
                  Advanced Intelligence
                </div>
                <h3 className="text-5xl font-black text-white mb-8 leading-[1.1] tracking-tighter">
                  That Understands <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Your Life.</span>
                </h3>
                <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-md">
                  We ensure you never miss a dose by learning your routine, while simultaneously checking for potential drug interactions in real-time.
                </p>
                
                <div className="mt-10 flex gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <p className="text-blue-400 font-bold text-sm">Real-time Check</p>
                    <p className="text-white/60 text-xs mt-1">Drug Interaction API</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <p className="text-indigo-400 font-bold text-sm">Routine Sync</p>
                    <p className="text-white/60 text-xs mt-1">Smart Scheduling</p>
                  </div>
                </div>
              </div>
              
              <div className="relative h-[300px] flex items-center justify-center">
                {/* Visual Representation of Adaptive Timing */}
                <div className="relative w-64 h-64">
                   <div className="absolute inset-0 border-2 border-dashed border-blue-500/30 rounded-full animate-[spin_20s_linear_infinite]"></div>
                   <div className="absolute inset-4 border border-indigo-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-blue-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-500/40 rotate-12 animate-float">
                        <Pill className="text-white w-16 h-16" />
                      </div>
                   </div>
                   {/* Orbiting points */}
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-400 rounded-full shadow-[0_0_20px_rgba(96,165,250,0.8)]"></div>
                   <div className="absolute bottom-10 left-0 w-3 h-3 bg-indigo-400 rounded-full shadow-[0_0_15px_rgba(129,140,248,0.8)]"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Feature 2: Family Guardian */}
          <div className="md:col-span-6 lg:col-span-4 bento-card glass border-blue-50 bg-white p-10 flex flex-col justify-between group min-h-[320px] rounded-[3rem]">
            <div className="flex justify-between items-start">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Safety Net</span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Family Guardian</h3>
              <p className="text-slate-500 text-lg font-medium leading-relaxed">
                Share your progress with loved ones automatically. Never miss a worry, never miss a dose.
              </p>
            </div>
          </div>

          {/* Feature 3: Wellness AI Demo */}
          <div className="md:col-span-6 lg:col-span-4 bento-card glass border-blue-100 bg-white p-10 flex flex-col group relative overflow-hidden rounded-[3rem] min-h-[480px]">
            <div className="absolute top-0 right-0 p-4 bg-blue-600 text-white rounded-bl-3xl font-black text-[10px] uppercase tracking-widest">Live Interactive AI</div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 mt-4 tracking-tight">Try Our Wellness AI</h3>
            <p className="text-slate-500 font-medium mb-8">How are you feeling right now?</p>
            
            <div className="flex gap-3 mb-10">
              {['Stressed', 'Tired', 'Happy'].map((mood) => (
                <button
                  key={mood}
                  onClick={() => handleMoodClick(mood)}
                  className={`flex-1 py-4 rounded-2xl border transition-all flex flex-col items-center gap-2 ${
                    activeMood === mood 
                    ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-xl shadow-blue-900/5 translate-y-[-4px]' 
                    : 'border-slate-100 hover:border-blue-200 text-slate-400 bg-slate-50/50'
                  }`}
                >
                  <span className="text-3xl">{mood === 'Stressed' ? '😰' : mood === 'Tired' ? '😴' : '😊'}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest">{mood}</span>
                </button>
              ))}
            </div>

            <div className="flex-1">
              {aiResponse ? (
                <div className="animate-fade-in p-6 bg-blue-600 rounded-[2rem] text-white relative shadow-2xl shadow-blue-600/20">
                   <p className="text-sm font-bold leading-relaxed italic">
                    "{aiResponse}"
                  </p>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                  <div className="flex justify-center gap-1.5 mb-4">
                    <span className="w-2 h-2 bg-blue-200 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-blue-300 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                  </div>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Clinical Assistant Waiting</span>
                </div>
              )}
            </div>
          </div>

          {/* Feature 4: Routine Mastery - Card Based Movement Design */}
          <div className="md:col-span-12 lg:col-span-8 bento-card glass border-blue-50 bg-blue-50/30 p-12 flex flex-col rounded-[3rem] group">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
              <div>
                <p className="text-blue-600 text-xs font-black uppercase tracking-[0.2em] mb-2">Health Ecosystem</p>
                <h3 className="text-4xl font-black text-slate-900 tracking-tight">Routine Mastery</h3>
              </div>
              <div className="flex items-center gap-2 text-slate-400 bg-white px-6 py-3 rounded-full border border-slate-100 shadow-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Wellness Protocol Active</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Diet', icon: '🥗', desc: 'Personalized food dos and donts based on medications.', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
                { title: 'Exercise', icon: '🏃‍♂️', desc: 'Curated movements that complement your treatment plan.', color: 'bg-orange-50 text-orange-600 border-orange-100' },
                { title: 'Sleep', icon: '🌙', desc: 'Optimized rest patterns to maximize clinical recovery.', color: 'bg-indigo-50 text-indigo-600 border-indigo-100' }
              ].map((item, idx) => (
                <div key={item.title} 
                  className={`p-8 rounded-[2rem] border-2 bg-white hover:scale-105 hover:rotate-2 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-xl group/card`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm`}>
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-black text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="mt-6 w-8 h-1.5 bg-slate-100 rounded-full group-hover/card:w-full transition-all duration-700"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;
