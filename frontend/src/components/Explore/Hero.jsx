import React, { useEffect, useState } from 'react';

const Hero = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = 642;
    const duration = 2000;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev + increment >= target) {
          clearInterval(timer);
          return target;
        }
        return prev + increment;
      });
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-blue-50/50 rounded-l-[100px] hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-bold text-sm mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            AI-POWERED PREVENTIVE HEALTH
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8">
            Your Complete <br/>
            <span className="text-blue-600">Health Guard</span> <br/>
            System.
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
            Never miss a dose, monitor your vitals, and keep your family informed—all in one professional platform designed for trust.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
            <button className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
              Register Now
            </button>
            <div className="flex items-center gap-3 px-6 py-4 glass border-slate-100">
              <span className="text-3xl font-black text-blue-600">{Math.floor(count)}+</span>
              <span className="text-sm font-medium text-slate-500 leading-tight">
                Patients suffering from <br/> mismanaged health today
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-sm font-medium">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                </div>
              ))}
            </div>
            <span>Trusted by 5,000+ families worldwide</span>
          </div>
        </div>

        <div className="flex-1 w-full lg:w-auto animate-fade-in" style={{animationDelay: '0.2s'}}>
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-100/50 rounded-3xl blur-2xl -z-10 animate-pulse-subtle"></div>
            <div className="glass p-4 sm:p-8 bg-white/80 border-white relative overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-lg">Health Status</h3>
                <div className="w-10 h-6 bg-blue-100 rounded-full flex items-center px-1">
                  <div className="w-4 h-4 bg-blue-600 rounded-full translate-x-4"></div>
                </div>
              </div>
              
              <div className="space-y-6">
                {[
                  { label: 'Medication Adherence', value: 94, color: 'bg-blue-600' },
                  { label: 'Routine Consistency', value: 87, color: 'bg-sky-500' },
                  { label: 'Emotional Balance', value: 78, color: 'bg-blue-400' }
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold text-slate-600">{item.label}</span>
                      <span className="text-sm font-bold text-blue-600">{item.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${item.color} rounded-full transition-all duration-1000`} 
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-600 rounded-lg text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-blue-900">AI Health Tip</h4>
                    <p className="text-xs text-blue-700 mt-1">Consistency is key! You've stayed on track with your meds for 12 days straight.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
