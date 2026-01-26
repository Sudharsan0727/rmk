'use client';

import { useEffect, useRef, useState } from 'react';

interface RevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    animation?: 'fade-in-up' | 'fade-in-left' | 'fade-in-right' | 'scale-in' | 'fade-in';
}

export default function Reveal({
    children,
    className = "",
    delay = 0,
    animation = 'fade-in-up'
}: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                // Add a small delay so it doesn't trigger instantly if it barely touches bottom
                setTimeout(() => {
                    setIsVisible(true);
                }, 100);
                if (ref.current) observer.unobserve(ref.current);
            }
        }, {
            threshold: 0.1, // Trigger when 10% visible
            rootMargin: "0px 0px -50px 0px" // Trigger slightly before bottom
        });

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) observer.disconnect();
        };
    }, []);

    // Map animation names to Tailwind classes defined in globals.css
    const animationClass = {
        'fade-in-up': 'animate-fade-in-up',
        'fade-in-left': 'animate-fade-in-left',
        'fade-in-right': 'animate-fade-in-right',
        'scale-in': 'animate-scale-in',
        'fade-in': 'animate-fade-in',
    }[animation];

    return (
        <div
            ref={ref}
            className={`${className} ${isVisible ? animationClass : 'opacity-0 translate-y-4'}`}
            style={{
                animationDelay: `${delay}ms`,
                transition: 'opacity 0.5s ease-out, transform 0.5s ease-out'
            }}
        >
            {children}
        </div>
    );
}
