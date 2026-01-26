'use client';

import React from 'react';
import Link from 'next/link';

interface AnimatedButtonProps {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    variant?: 'primary' | 'outline' | 'white';
    disabled?: boolean;
}

export default function AnimatedButton({
    children,
    href,
    onClick,
    type = 'button',
    className = '',
    variant = 'primary',
    disabled = false
}: AnimatedButtonProps) {
    const baseStyles = "group relative overflow-hidden px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 shadow-lg w-fit";

    const variants = {
        primary: "bg-primary text-white shadow-primary/30 hover:bg-primary/90",
        outline: "bg-transparent text-primary border-2 border-primary shadow-none hover:bg-primary/5",
        white: "bg-white text-primary shadow-slate-200/50 hover:bg-slate-50"
    };

    const combinedClassName = `${baseStyles} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed grayscale pointer-events-none' : ''}`;

    const content = (
        <>
            <span className="relative z-10 flex items-center gap-2">
                {children}
            </span>

            {/* Bubble Animation Effect */}
            <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-[-20px] left-[10%] w-6 h-6 bg-white/30 rounded-full blur-[1px] group-hover:animate-[bubble-up_1.5s_infinite_ease-out]" />
                <div className="absolute bottom-[-20px] left-[30%] w-4 h-4 bg-white/20 rounded-full blur-[1px] group-hover:animate-[bubble-up_1.8s_infinite_ease-out_0.2s]" />
                <div className="absolute bottom-[-20px] left-[50%] w-7 h-7 bg-white/40 rounded-full blur-[1px] group-hover:animate-[bubble-up_2s_infinite_ease-out_0.5s]" />
                <div className="absolute bottom-[-20px] left-[70%] w-5 h-5 bg-white/25 rounded-full blur-[1px] group-hover:animate-[bubble-up_1.2s_infinite_ease-out_0.1s]" />
                <div className="absolute bottom-[-20px] left-[85%] w-6 h-6 bg-white/35 rounded-full blur-[1px] group-hover:animate-[bubble-up_1.6s_infinite_ease-out_0.4s]" />
            </div>
        </>
    );

    if (href) {
        return (
            <Link href={href} className={combinedClassName}>
                {content}
            </Link>
        );
    }

    return (
        <button type={type} onClick={onClick} className={combinedClassName} disabled={disabled}>
            {content}
        </button>
    );
}
