'use client';

import { Home, Phone, ArrowUp } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function FloatingDock() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <div className={`fixed z-50 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] 
            ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-24 opacity-0 pointer-events-none'}
            right-4 bottom-10 md:right-8 md:top-1/2 md:-translate-y-1/2 md:bottom-auto`}>

            <div className="flex flex-col items-center gap-1.5 p-1.5 md:p-3 bg-slate-900/90 backdrop-blur-2xl border border-white/10 rounded-3xl md:rounded-full shadow-2xl ring-1 ring-white/20">

                <Link href="/" className="p-2.5 md:p-3 rounded-2xl md:rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all group relative">
                    <Home className="w-5 h-5" />
                    <span className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-4 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap font-sans font-bold">Home</span>
                </Link>

                <div className="w-6 h-px bg-white/10 mx-auto"></div>

                <a href="tel:+917010919877" className="p-2.5 md:p-3 rounded-2xl md:rounded-full text-slate-400 hover:text-primary hover:bg-white/10 transition-all group relative">
                    <Phone className="w-5 h-5" />
                    <span className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-4 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap font-sans font-bold">Call Us</span>
                </a>

                <a href="https://wa.me/918072877081" target="_blank" rel="noopener noreferrer" className="p-2.5 md:p-3 rounded-2xl md:rounded-full text-slate-400 hover:text-green-500 hover:bg-white/10 transition-all group relative">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.446 4.432-9.877 9.888-9.877 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.449-4.433 9.879-9.889 9.879m8.377-18.254A11.042 11.042 0 0012.051 0C5.992 0 1.07 4.922 1.067 10.98c0 1.937.505 3.828 1.465 5.495L0 23.999l7.669-2.012a11.036 11.036 0 005.385 1.391h.005c6.06 0 10.98-4.922 10.983-10.98a11.025 11.025 0 00-3.167-7.76z" />
                    </svg>
                    <span className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-4 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap font-sans font-bold">WhatsApp</span>
                </a>

                <div className="w-6 h-px bg-white/10 mx-auto"></div>

                <button onClick={scrollToTop} className="p-2.5 md:p-3 rounded-2xl md:rounded-full bg-primary text-white hover:scale-110 active:scale-95 transition-all shadow-lg shadow-primary/20 group relative">
                    <ArrowUp className="w-5 h-5" />
                    <span className="hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-4 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap font-sans font-bold">Top</span>
                </button>
            </div>
        </div>
    );
}
