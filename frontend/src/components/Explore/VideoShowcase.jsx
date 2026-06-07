import React, { useEffect, useRef } from 'react';

const InfoSection = ({ title, desc, details, videoPlaceholder, reverse }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-12');
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={sectionRef}
      className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24 py-24 opacity-0 translate-y-12 transition-all duration-1000 ease-out`}
    >
      <div className="flex-1 space-y-6">
        <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-bold tracking-wide uppercase">
          {title}
        </div>
        <h3 className="text-4xl font-extrabold text-slate-900 leading-tight">
          {desc}
        </h3>
        <p className="text-lg text-slate-600 leading-relaxed">
          {details}
        </p>
        <ul className="space-y-4 pt-4">
          {['24/7 AI-Monitoring', 'Real-time Family Alerts', 'Smart Habit Suggestions'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
              <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-1 w-full">
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 to-sky-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="aspect-video rounded-3xl shadow-2xl overflow-hidden relative border border-white/50 bg-slate-900">
             <video 
               src={videoPlaceholder} 
               className="w-full h-full object-cover" 
               autoPlay 
               muted 
               loop 
               playsInline
             />
             <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const VideoShowcase = () => {
  return (
    <section className="px-6 py-20 bg-white">
      <div className="max-w-7xl mx-auto divide-y divide-slate-100">
        
        {/* Section 1: What is NeverMiss */}
        <InfoSection 
          title="01. The Definition"
          desc="What is NeverMiss?"
          details="NeverMiss is more than just a reminder app—it's your AI-powered healthcare guardian. It's a comprehensive ecosystem designed to manage your medications, track your emotional well-being, and bridge the gap between you and your family's health needs using advanced predictive logic."
          videoPlaceholder="/what is.mp4"
          reverse={false}
        />

        {/* Section 2: How it works & helps */}
        <InfoSection 
          title="02. The Process"
          desc="How It Works & Helps?"
          details="The system integrates directly with your daily routine. By analyzing your medication schedule, mood patterns, and activity levels, NeverMiss provides smart, adaptive notifications that aren't just loud—they're relevant. It helps by reducing the cognitive load of health management, ensuring you stay consistent without the stress."
          videoPlaceholder="/how it is.mp4"
          reverse={true}
        />

        {/* Section 3: Why you need it */}
        <InfoSection 
          title="03. The Impact"
          desc="Why You Need NeverMiss?"
          details="Medication mismanagement is a leading cause of preventable health complications. NeverMiss provides the peace of mind that comes from knowing you're on track, and that your loved ones are notified if something goes wrong. It's about taking control of your future health, today."
          videoPlaceholder="/why it is.mp4"
          reverse={false}
        />

      </div>
    </section>
  );
};

export default VideoShowcase;
