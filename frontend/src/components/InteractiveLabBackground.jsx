import { useState, useEffect, useMemo } from 'react';
import { Pill, Heart, Stethoscope, Activity, Plus, Shield } from 'lucide-react';

const ICONS = [Pill, Heart, Stethoscope, Activity, Plus, Shield];

const PREDEFINED_ITEMS = [
    { id: 0, iconIdx: 0, xPct: 10, yPct: 15, size: 52, delay: '0s' },
    { id: 1, iconIdx: 1, xPct: 80, yPct: 10, size: 44, delay: '2s' },
    { id: 2, iconIdx: 2, xPct: 25, yPct: 45, size: 60, delay: '4s' },
    { id: 3, iconIdx: 3, xPct: 70, yPct: 40, size: 48, delay: '1s' },
    { id: 4, iconIdx: 4, xPct: 15, yPct: 75, size: 42, delay: '3s' },
    { id: 5, iconIdx: 5, xPct: 85, yPct: 70, size: 56, delay: '5s' },
    { id: 6, iconIdx: 0, xPct: 50, yPct: 20, size: 46, delay: '2.5s' },
    { id: 7, iconIdx: 1, xPct: 40, yPct: 80, size: 54, delay: '1.5s' },
    { id: 8, iconIdx: 2, xPct: 90, yPct: 35, size: 50, delay: '3.5s' },
    { id: 9, iconIdx: 3, xPct: 5, yPct: 50, size: 45, delay: '0.5s' },
    { id: 10, iconIdx: 4, xPct: 60, yPct: 65, size: 58, delay: '4.5s' },
    { id: 11, iconIdx: 5, xPct: 35, yPct: 30, size: 48, delay: '2s' }
];

const FloatingItem = ({ Icon, xPct, yPct, size, delay, mousePos }) => {
    // Compute repel offset purely based on mouse position
    const offset = useMemo(() => {
        if (typeof window === 'undefined') return { x: 0, y: 0 };
        const itemX = (xPct / 100) * window.innerWidth;
        const itemY = (yPct / 100) * window.innerHeight;
        const dx = itemX - mousePos.x;
        const dy = itemY - mousePos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0 && distance < 250) {
            const force = (250 - distance) / 250;
            return {
                x: (dx / distance) * force * 40,
                y: (dy / distance) * force * 40
            };
        }
        return { x: 0, y: 0 };
    }, [mousePos, xPct, yPct]);

    return (
        <div 
            className="absolute transition-transform duration-700 ease-out"
            style={{ 
                left: `${xPct}%`, 
                top: `${yPct}%`,
                transform: `translate(${offset.x}px, ${offset.y}px)`,
                animation: `float-slow 20s infinite ease-in-out ${delay}`,
                opacity: 0.12,
                perspective: '1000px'
            }}
        >
            <div className="transform-gpu hover:scale-150 transition-transform duration-500" style={{ transform: 'rotateX(45deg) rotateY(45deg)' }}>
                <Icon size={size} strokeWidth={1.2} />
            </div>
        </div>
    );
};

const InteractiveLabBackground = () => {
    const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#F8FAFC]">
            <style>
                {`
                @keyframes float-slow {
                    0%, 100% { transform: translate(0, 0) rotate(0deg); }
                    33% { transform: translate(30px, -50px) rotate(10deg); }
                    66% { transform: translate(-20px, 40px) rotate(-10deg); }
                }
                `}
            </style>
            
            {/* Ambient Light Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-200/20 blur-[120px] rounded-full animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/20 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>

            {/* Floating Interactive Icons */}
            {PREDEFINED_ITEMS.map(item => {
                const IconComponent = ICONS[item.iconIdx];
                return (
                    <FloatingItem 
                        key={item.id} 
                        Icon={IconComponent} 
                        xPct={item.xPct}
                        yPct={item.yPct}
                        size={item.size}
                        delay={item.delay}
                        mousePos={mousePos}
                    />
                );
            })}

            {/* Grid overlay for a high-tech feel */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
    );
};

export default InteractiveLabBackground;
