import React from 'react';
import { Pill, Heart, Shield, Activity, Plus } from 'lucide-react';

const FloatingBackground = () => {
  const icons = [
    { Icon: Pill,     color: 'rgba(147,197,253,0.35)', size: 40, top: '10%', left: '5%',  delay: '0s'   },
    { Icon: Heart,    color: 'rgba(186,230,253,0.28)', size: 30, top: '25%', left: '85%', delay: '1s'   },
    { Icon: Shield,   color: 'rgba(219,234,254,0.35)', size: 50, top: '65%', left: '15%', delay: '2s'   },
    { Icon: Activity, color: 'rgba(186,230,253,0.28)', size: 35, top: '80%', left: '75%', delay: '0.5s' },
    { Icon: Plus,     color: 'rgba(147,197,253,0.18)', size: 25, top: '45%', left: '45%', delay: '1.5s' },
    { Icon: Pill,     color: 'rgba(186,230,253,0.35)', size: 45, top: '15%', left: '60%', delay: '2.5s' },
    { Icon: Heart,    color: 'rgba(219,234,254,0.28)', size: 30, top: '55%', left: '90%', delay: '3s'   },
    { Icon: Activity, color: 'rgba(186,230,253,0.18)', size: 40, top: '40%', left: '10%', delay: '1.2s' },
  ];

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: -20, overflow: 'hidden' }}>
      {icons.map((item, idx) => (
        <div
          key={idx}
          className="animate-float"
          style={{
            position: 'absolute',
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
            color: item.color,
          }}
        >
          <item.Icon size={item.size} strokeWidth={1.5} />
        </div>
      ))}
      {/* Soft vignette to keep content readable */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(248,250,252,0.85) 100%)'
      }} />
    </div>
  );
};

export default FloatingBackground;
