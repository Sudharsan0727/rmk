'use client';

import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AnimatedButton from "./AnimatedButton";

export default function Hero() {
    return (
        <section className="relative min-h-[calc(100vh-80px)] lg:h-[calc(100vh-80px)] bg-slate-950 py-20 lg:py-0 overflow-hidden flex items-center">

            {/* Background Image - Temporary Unsplash High-End Corporate View */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-corporate-v3.png"
                    alt="RMK Group Corporate Headquarters"
                    fill
                    className="object-cover opacity-40 lg:opacity-50"
                    priority
                />
                {/* Deep Professional Black Overlay & Gradient */}
                <div className="absolute inset-0 bg-black/50 lg:bg-black/40"></div>
                <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-slate-950 via-slate-950/70 lg:via-slate-950/60 to-transparent"></div>
            </div>

            {/* Content Container - Clean & Minimal Editorial Layout */}
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 relative z-10">
                <div className="max-w-4xl animate-fade-in text-center lg:text-left flex flex-col items-center lg:items-start">

                    {/* Minimalist Top Indicator */}
                    <div className="flex items-center gap-4 mb-5 md:mb-5">
                        <div className="hidden lg:block w-12 h-[1px] bg-primary"></div>
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-slate-400">
                            Professional Integrity Since 2005
                        </span>
                    </div>

                    {/* Headline - Standard Professional Size & Weight */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.2] lg:leading-tight mb-6 md:mb-5 max-w-3xl">
                        A Global Business Group
                        <span className="text-primary italic font-semibold"> Structured for Success.</span>
                    </h1>

                    {/* Description - Normal Weight, Sober Executive Tone */}
                    <p className="text-sm md:text-base lg:text-lg text-slate-300 mb-8 md:mb-12 max-w-2xl leading-loose font-normal opacity-90">
                        Empowering industries through a diversified portfolio of scalable solutions. We deliver excellence across manpower, finance, real estate, and global trade with an unwavering commitment to compliance.
                    </p>

                    {/* Actions - Clean Button Aesthetics */}
                    <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 w-full sm:w-auto">
                        <a
                            href="/contact#contact-form"
                            className="w-full sm:w-auto px-8 py-4 text-base group relative overflow-hidden rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 shadow-lg bg-primary text-white shadow-primary/30 hover:bg-primary/90"
                        >
                            Partner With Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>

                        <Link
                            href="/about"
                            className="flex items-center gap-3 text-white font-semibold hover:text-primary transition-colors group py-2"
                        >
                            <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary transition-all duration-300">
                                <Play className="w-3 h-3 fill-current ml-0.5" />
                            </span>
                            <span className="text-sm md:text-base">View Our Journey</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Decorative Polish at the Edge */}
            <div className="absolute bottom-0 right-0 w-full lg:w-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="absolute top-1/4 right-0 w-48 h-48 md:w-64 md:h-64 bg-primary/10 lg:bg-primary/5 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>

        </section>
    );
}
