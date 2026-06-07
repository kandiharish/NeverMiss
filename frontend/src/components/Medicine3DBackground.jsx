import React from 'react';

const Medicine3DBackground = () => {
    // Generate an array of floating items
    const pills = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        duration: `${15 + Math.random() * 10}s`,
        scale: 0.5 + Math.random() * 1.5,
        rotation: Math.random() * 360,
    }));

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-10] bg-slate-50/50">
            <style>
                {`
                @keyframes float3D {
                    0% { transform: translateY(0) rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
                    33% { transform: translateY(-40px) rotateX(120deg) rotateY(120deg) rotateZ(60deg); }
                    66% { transform: translateY(20px) rotateX(240deg) rotateY(240deg) rotateZ(120deg); }
                    100% { transform: translateY(0) rotateX(360deg) rotateY(360deg) rotateZ(0deg); }
                }
                .pill-container {
                    perspective: 1000px;
                }
                .pill-3d {
                    width: 40px;
                    height: 80px;
                    position: relative;
                    transform-style: preserve-3d;
                    animation: float3D linear infinite;
                }
                .pill-half {
                    position: absolute;
                    width: 100%;
                    height: 50%;
                    border-radius: 40px 40px 0 0;
                    backface-visibility: hidden;
                }
                .pill-top {
                    background: linear-gradient(135deg, #ef4444, #f87171);
                    top: 0;
                }
                .pill-bottom {
                    background: linear-gradient(135deg, #ffffff, #e2e8f0);
                    bottom: 0;
                    border-radius: 0 0 40px 40px;
                }
                .pill-side {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 40px;
                    transform: translateZ(-1px);
                }
                `}
            </style>

            {pills.map((pill) => (
                <div 
                    key={pill.id}
                    className="pill-container absolute"
                    style={{ 
                        top: pill.top, 
                        left: pill.left,
                        transform: `scale(${pill.scale}) rotate(${pill.rotation}deg)`,
                        opacity: 0.15
                    }}
                >
                    <div 
                        className="pill-3d"
                        style={{ 
                            animationDuration: pill.duration,
                            animationDelay: pill.delay
                        }}
                    >
                        <div className="pill-side"></div>
                        <div className="pill-half pill-top"></div>
                        <div className="pill-half pill-bottom"></div>
                    </div>
                </div>
            ))}

            {/* Soft glass overlay to keep text readable */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
        </div>
    );
};

export default Medicine3DBackground;
