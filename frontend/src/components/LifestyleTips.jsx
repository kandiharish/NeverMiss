import React from 'react';
import { Leaf, Droplets, Zap, Moon } from 'lucide-react';

const LifestyleTips = () => {
    const tips = [
        {
            title: "Hydration Focus",
            desc: "Drink 2L of water today to improve energy and metabolism.",
            icon: <Droplets className="text-blue-500" />,
            color: "bg-blue-50"
        },
        {
            title: "Mindful Movement",
            desc: "A 15-min light walk can lower cortisol levels significantly.",
            icon: <Zap className="text-orange-500" />,
            color: "bg-orange-50"
        },
        {
            title: "Sleep Hygiene",
            desc: "Try to sleep by 10:30 PM to sync with your circadian rhythm.",
            icon: <Moon className="text-indigo-500" />,
            color: "bg-indigo-50"
        },
        {
            title: "Nutrient Boost",
            desc: "Include green leafy vegetables for essential magnesium.",
            icon: <Leaf className="text-emerald-500" />,
            color: "bg-emerald-50"
        }
    ];

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900">Lifestyle Suggestions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tips.map((tip, i) => (
                    <div key={i} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-5">
                        <div className={`w-12 h-12 ${tip.color} rounded-2xl flex items-center justify-center shrink-0`}>
                            {tip.icon}
                        </div>
                        <div>
                            <p className="font-bold text-slate-900">{tip.title}</p>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{tip.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LifestyleTips;
