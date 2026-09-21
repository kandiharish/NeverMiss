const STATIC_PILLS = [
    { id: 0, top: '8%', left: '12%', delay: '0s', duration: '18s', scale: 0.9, rotation: 45 },
    { id: 1, top: '22%', left: '85%', delay: '2s', duration: '22s', scale: 1.2, rotation: 120 },
    { id: 2, top: '15%', left: '48%', delay: '4s', duration: '16s', scale: 0.7, rotation: 210 },
    { id: 3, top: '65%', left: '10%', delay: '1s', duration: '25s', scale: 1.1, rotation: 30 },
    { id: 4, top: '78%', left: '80%', delay: '3s', duration: '19s', scale: 0.8, rotation: 165 },
    { id: 5, top: '40%', left: '92%', delay: '5s', duration: '21s', scale: 1.3, rotation: 80 },
    { id: 6, top: '50%', left: '25%', delay: '2.5s', duration: '17s', scale: 0.85, rotation: 290 },
    { id: 7, top: '88%', left: '42%', delay: '1.5s', duration: '24s', scale: 1.0, rotation: 140 },
    { id: 8, top: '32%', left: '68%', delay: '3.5s', duration: '20s', scale: 1.15, rotation: 15 },
    { id: 9, top: '5%', left: '72%', delay: '0.8s', duration: '23s', scale: 0.75, rotation: 195 },
    { id: 10, top: '92%', left: '18%', delay: '4.2s', duration: '18s', scale: 1.05, rotation: 75 },
    { id: 11, top: '60%', left: '60%', delay: '2.8s', duration: '22s', scale: 0.95, rotation: 330 },
    { id: 12, top: '28%', left: '5%', delay: '1.2s', duration: '19s', scale: 1.25, rotation: 110 },
    { id: 13, top: '75%', left: '38%', delay: '3.8s', duration: '21s', scale: 0.8, rotation: 240 },
    { id: 14, top: '18%', left: '32%', delay: '4.8s', duration: '20s', scale: 1.1, rotation: 160 }
];

const Medicine3DBackground = () => {
    const pills = STATIC_PILLS;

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
