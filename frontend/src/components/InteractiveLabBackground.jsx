import React, { useState, useEffect } from 'react';
import { Pill, Heart, Stethoscope, Activity, Plus, Shield } from 'lucide-react';

const FloatingItem = ({ Icon, initialX, initialY, delay, mousePos }) => {
    const [pos, setPos] = useState({ x: initialX, y: initialY });
    
    // Mouse interaction logic: Drift away from cursor
    useEffect(() => {
        const dx = pos.x - mousePos.x;
        const dy = pos.y - mousePos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 300) {
            const force = (300 - distance) / 300;
            setPos(prev => ({
                x: prev.x + (dx / distance) * force * 50,
                y: prev.y + (dy / distance) * force * 50
            }));
        }
    }, [mousePos]);

    return (
        <div 
            className="absolute transition-all duration-1000 ease-out"
            style={{ 
                left: `${pos.x}px`, 
                top: `${pos.y}px`,
                animation: `float-slow 20s infinite ease-in-out ${delay}`,
                opacity: 0.1,
                perspective: '1000px'
            }}
        >
            <div className="transform-gpu hover:scale-150 transition-transform duration-500" style={{ transform: 'rotateX(45deg) rotateY(45deg)' }}>
                <Icon size={40 + Math.random() * 40} strokeWidth={1} />
            </div>
        </div>
    );
};

const InteractiveLabBackground = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [items, setItems] = useState([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        
        // Generate initial items
        const icons = [Pill, Heart, Stethoscope, Activity, Plus, Shield];
        const newItems = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            Icon: icons[Math.floor(Math.random() * icons.length)],
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            delay: `${Math.random() * 10}s`
        }));
        setItems(newItems);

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
            {items.map(item => (
                <FloatingItem 
                    key={item.id} 
                    Icon={item.Icon} 
                    initialX={item.x} 
                    initialY={item.y} 
                    delay={item.delay}
                    mousePos={mousePos}
                />
            ))}

            {/* Grid overlay for a high-tech feel */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
    );
};

export default InteractiveLabBackground;
