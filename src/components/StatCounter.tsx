'use client';

import { useEffect, useState, useRef } from 'react';
import Reveal from './Reveal';

interface StatItemProps {
    value: number;
    label: string;
    suffix?: string;
}

function ProfessionalCounter({ value, label, suffix = "" }: StatItemProps) {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLDivElement>(null);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setHasStarted(true);
        }, { threshold: 0.5 });

        if (countRef.current) observer.observe(countRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!hasStarted) return;
        let start = 0;
        const duration = 2000;
        const increment = value / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [hasStarted, value]);

    return (
        <div ref={countRef} className="flex items-start gap-4 lg:gap-6 group">
            {/* Structural Accent Line */}
            <div className="w-1.5 h-12 lg:h-16 bg-primary/20 rounded-full overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full bg-primary transition-all duration-1000 ease-out h-0 group-hover:h-full"
                    style={{ height: hasStarted ? '100%' : '0%' }}
                />
            </div>

            <div className="space-y-1">
                <div className="text-4xl lg:text-5xl font-black text-slate-900 font-display tracking-tighter leading-none group-hover:text-primary transition-colors duration-500">
                    {count}{suffix}
                </div>
                <div className="text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-sans opacity-80 group-hover:opacity-100 transition-opacity">
                    {label}
                </div>
            </div>
        </div>
    );
}

export default function StatCounter() {
    return (
        <section className="bg-white py-16 lg:py-24 relative overflow-hidden border-b border-slate-100">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fd4602 1px, transparent 0)', backgroundSize: '32px 32px' }}
            />

            <div className="max-w-7xl mx-auto px-8 lg:px-12">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    <Reveal delay={100}>
                        <ProfessionalCounter value={25} suffix="+" label="Years of Excellence" />
                    </Reveal>
                    <Reveal delay={200}>
                        <ProfessionalCounter value={500} suffix="+" label="Project Milestones" />
                    </Reveal>
                    <Reveal delay={300}>
                        <ProfessionalCounter value={5000} suffix="+" label="Happy Clients" />
                    </Reveal>
                    <Reveal delay={400}>
                        <ProfessionalCounter value={100} suffix="%" label="Compliance Standard" />
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
