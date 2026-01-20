'use client';

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop",
        subtitle: "Workforce & Security",
        title: "Protecting What Matters Most",
        description: "Providing comprehensive security solutions and trained personnel to safeguard businesses, assets, and communities worldwide.",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2670&auto=format&fit=crop",
        subtitle: "Financial Services",
        title: "Intelligent Capital Solutions",
        description: "Strategic financial planning, asset management, and investment services tailored for sustainable growth and prosperity.",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2673&auto=format&fit=crop",
        subtitle: "Real Estate Development",
        title: "Building Premier Properties",
        description: "Developing world-class residential and commercial real estate projects that redefine modern living and business spaces.",
    }
];

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
        setIsAutoPlaying(false);
    }, []);

    const prevSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
        setIsAutoPlaying(false);
    }, []);

    // Auto-play
    useEffect(() => {
        if (!isAutoPlaying) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlaying]);

    return (
        <section className="relative h-screen min-h-[600px] w-full bg-slate-900 overflow-hidden group">

            {/* MAIN SLIDER CONTAINER */}
            {/* We translate this container to slide images */}
            <div
                className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div key={slide.id} className="relative w-full h-full flex-shrink-0">
                        {/* Image */}
                        <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            className="object-cover"
                            priority={slide.id === 1}
                        />
                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-black/40"></div>
                    </div>
                ))}
            </div>

            {/* FLOATING TEXT CONTENT (Static Overlay) */}
            {/* The text changes based on index but stays in position */}
            <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
                <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">

                    {/* Left: Text */}
                    <div className="pointer-events-auto max-w-2xl text-center md:text-left">
                        {slides.map((slide, index) => (
                            <div
                                key={slide.id}
                                className={`transition-all duration-700 absolute md:static top-1/2 left-4 right-4 -translate-y-1/2 md:translate-y-0 ${index === currentIndex
                                    ? "opacity-100 translate-x-0"
                                    : "opacity-0 -translate-x-8 hidden" // Using hidden to prevent layout shifts issues if absolute
                                    }`}
                                style={{ display: index === currentIndex ? 'block' : 'none' }} // Ensure only active takes space/shows
                            >
                                <div className="inline-block px-3 py-1 mb-6 border border-white/30 rounded-full bg-white/10 backdrop-blur-md">
                                    <span className="text-sm font-bold tracking-widest uppercase text-white">{slide.subtitle}</span>
                                </div>
                                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                                    {slide.title}
                                </h1>
                                <p className="text-xl text-slate-200 mb-8 max-w-lg mx-auto md:mx-0 font-light leading-relaxed">
                                    {slide.description}
                                </p>
                                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                                    <Link
                                        href="#ventures"
                                        className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-orange-600 transition-colors w-full sm:w-auto text-center"
                                    >
                                        Explore Projects
                                    </Link>
                                    <Link
                                        href="#contact"
                                        className="px-8 py-4 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 transition-colors w-full sm:w-auto text-center flex items-center justify-center gap-2"
                                    >
                                        Partner With Us
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right: Navigation Cards (Next Slide Preview) - Desktop Only */}
                    <div className="hidden md:block pointer-events-auto bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl max-w-xs w-full">
                        <div className="flex justify-between items-center mb-4 text-white border-b border-white/10 pb-4">
                            <span className="text-xs font-bold uppercase tracking-wider">Next Chapter</span>
                            <div className="flex gap-2">
                                <button onClick={prevSlide} className="p-2 hover:bg-white/10 rounded-full transition-colors"><ArrowLeft className="w-4 h-4" /></button>
                                <button onClick={nextSlide} className="p-2 hover:bg-white/10 rounded-full transition-colors"><ArrowRight className="w-4 h-4" /></button>
                            </div>
                        </div>
                        <div className="relative h-32 w-full rounded-lg overflow-hidden mb-3">
                            <Image
                                src={slides[(currentIndex + 1) % slides.length].image}
                                alt="Next"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <h4 className="text-white font-bold text-lg mb-1">{slides[(currentIndex + 1) % slides.length].title}</h4>
                        <p className="text-white/60 text-sm line-clamp-2">{slides[(currentIndex + 1) % slides.length].description}</p>
                    </div>

                </div>
            </div>

            {/* Mobile Navigation Controls */}
            <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-4 md:hidden pointer-events-auto">
                <button onClick={prevSlide} className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20"><ArrowLeft className="w-5 h-5" /></button>
                <button onClick={nextSlide} className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20"><ArrowRight className="w-5 h-5" /></button>
            </div>

        </section>
    );
}
