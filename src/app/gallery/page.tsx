'use client';

import { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import {
    Camera, Image as ImageIcon, Users,
    Trophy, Film, Sprout, Check, Maximize2,
    ArrowRight, MapPin, Calendar, Heart
} from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";

const categories = ["All", "Coimbatur Perur Patteeswarar Kovil", "Pallavaram Pongal", "Parutthikottai", "Samatthuva Pongal"];

const galleryItems = [



    {
        title: "Parutthikottai Celebration",
        category: "Parutthikottai",
        image: "/2X2A0164.JPG",
        location: "Parutthikottai",
        year: "2024",
        size: "medium"
    },
    {
        title: "Parutthikottai Image 1",
        category: "Parutthikottai",
        image: "/Paruthikottai gallery/1E6A9441.JPG",
        location: "Parutthikottai",
        year: "2024",
        size: "medium"
    },
    {
        title: "Parutthikottai Image 2",
        category: "Parutthikottai",
        image: "/Paruthikottai gallery/1E6A9451.JPG",
        location: "Parutthikottai",
        year: "2024",
        size: "medium"
    },
    {
        title: "Parutthikottai Image 3",
        category: "Parutthikottai",
        image: "/Paruthikottai gallery/1E6A9566.JPG",
        location: "Parutthikottai",
        year: "2024",
        size: "medium"
    },
    {
        title: "Parutthikottai Image 4",
        category: "Parutthikottai",
        image: "/Paruthikottai gallery/1E6A9552.JPG",
        location: "Parutthikottai",
        year: "2024",
        size: "medium"
    },
    {
        title: "Parutthikottai Image 5",
        category: "Parutthikottai",
        image: "/Paruthikottai gallery/1E6A9574.JPG",
        location: "Parutthikottai",
        year: "2024",
        size: "medium"
    },
    {
        title: "Parutthikottai Image 6",
        category: "Parutthikottai",
        image: "/Paruthikottai gallery/1E6A9622.JPG",
        location: "Parutthikottai",
        year: "2024",
        size: "medium"
    },
    {
        title: "Parutthikottai Image 7",
        category: "Parutthikottai",
        image: "/Paruthikottai gallery/1E6A9594.JPG",
        location: "Parutthikottai",
        year: "2024",
        size: "medium"
    },

    {
        title: "Samatthuva Pongal Image 1",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7282.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },

    {
        title: "Samatthuva Pongal Image 3",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7293.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },

    {
        title: "Samatthuva Pongal Image 5",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7339 - Copy.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },



    {
        title: "Samatthuva Pongal Image 9",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7398.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },
    {
        title: "Samatthuva Pongal Image 10",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7402.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },
    {
        title: "Samatthuva Pongal Image 11",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7480.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },
    {
        title: "Samatthuva Pongal Image 12",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7495.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },
    {
        title: "Samatthuva Pongal Image 13",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7516.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },

    {
        title: "Samatthuva Pongal Image 15",
        category: "Samatthuva Pongal",
        image: "/Samathuva pongal/HG8A7709.JPG",
        location: "Samatthuva Pongal",
        year: "2024",
        size: "medium"
    },


    {
        title: "Perur Patteeswarar Kovil Team Meeting",
        category: "Coimbatur Perur Patteeswarar Kovil",
        image: "/perur-kovil-team.jpg",
        location: "Coimbatore",
        year: "2024",
        size: "large"
    },
    {
        title: "Perur Kovil Community Rice Planting",
        category: "Coimbatur Perur Patteeswarar Kovil",
        image: "/perur-kovil-farming.jpg",
        location: "Coimbatore",
        year: "2024",
        size: "large"
    },
    {
        title: "Perur Kovil Temple Ritual",
        category: "Coimbatur Perur Patteeswarar Kovil",
        image: "/perur-kovil-ritual.jpg",
        location: "Coimbatore",
        year: "2024",
        size: "medium"
    },
    {
        title: "Perur Kovil Traditional Swing Ceremony",
        category: "Coimbatur Perur Patteeswarar Kovil",
        image: "/perur-kovil-swing.jpg",
        location: "Coimbatore",
        year: "2024",
        size: "medium"
    },
    {
        title: "Perur Kovil Team Honors Ceremony",
        category: "Coimbatur Perur Patteeswarar Kovil",
        image: "/perur-kovil-team-garland.jpg",
        location: "Coimbatore",
        year: "2024",
        size: "large"
    },

    {
        title: "Pallavaram Pongal Awards Ceremony 2024",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-awards.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "large"
    },
    {
        title: "Pallavaram Pongal Trophy Presentation",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-trophy.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "medium"
    },
    {
        title: "Pallavaram Pongal Team Celebration",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-team1.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "large"
    },
    {
        title: "Pallavaram Pongal Community Gathering",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-team2.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "medium"
    },
    {
        title: "Pallavaram Pongal Traditional Cooking",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-cooking.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "large"
    },
    {
        title: "Pallavaram Pongal Children's Activities",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-kids.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "medium"
    },
    {
        title: "Pallavaram Pongal Community Event",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-community.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "large"
    },
    {
        title: "Pallavaram Pongal Sports Competition",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-sports.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "medium"
    },
    {
        title: "Pallavaram Pongal Police Coordination",
        category: "Pallavaram Pongal",
        image: "/pallavaram-pongal-police.jpg",
        location: "Pallavaram",
        year: "2024",
        size: "medium"
    }
];

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = activeCategory === "All"
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    return (
        <main className="min-h-screen bg-white selection:bg-primary/30 selection:text-white">
            <Navbar />

            {/* SECTION 1: HERO - Cinematic Visual Banner */}
            <section className="relative h-[400px] lg:h-[500px] w-full flex items-center overflow-hidden bg-[#0d1b2a]">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a] via-[#0d1b2a]/80 to-transparent z-10"></div>
                    <Image
                        src="/Gallery_banner.png"
                        alt="RMK Gallery"
                        fill
                        className="object-cover opacity-30"
                    />
                    {/* Decorative Polish */}
                    <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-primary/10 rounded-tl-full blur-[100px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-20 w-full">
                    <div className="max-w-3xl space-y-6 animate-fade-in-left">
                        {/* Breadcrumbs */}
                        <nav className="flex items-center gap-3 mb-4">
                            <Link href="/" className="text-xs font-bold uppercase tracking-[0.1em] text-white/50 hover:text-primary transition-colors font-display">Home</Link>
                            <div className="w-4 h-px bg-white/20"></div>
                            <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Visual Gallery</span>
                        </nav>

                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight font-display">
                                Capturing <br />
                                <span className="text-primary italic font-semibold">Moments</span> of Impact.
                            </h1>
                            <div className="w-24 h-1.5 bg-primary rounded-full"></div>
                        </div>

                        <p className="text-slate-300 text-lg lg:text-xl font-normal leading-relaxed max-w-2xl pt-4 font-sans">
                            A visual chronicle of our industrial milestones, social welfare initiatives, and corporate legacy spanning over 25 years.
                        </p>
                    </div>
                </div>

                {/* Slanted Bottom Divider */}
                <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-none z-30">
                    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] lg:h-[60px] fill-white">
                        <path d="M1200 120L0 120 1200 0z"></path>
                    </svg>
                </div>
            </section>

            {/* SECTION 2: GALLERY GRID - Staggered Asymmetric System */}
            <section className="py-24 lg:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4">

                    {/* Category Filter - Minimalist Tab System */}
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12 lg:mb-28 animate-fade-in-up">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 sm:px-8 py-2 sm:py-3 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] transition-all duration-500 font-display ${activeCategory === cat
                                    ? "bg-slate-950 text-white shadow-xl shadow-slate-900/20 scale-105"
                                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* The Grid */}
                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-8 space-y-4 sm:space-y-8 animate-fade-in-up delay-200">
                        {filteredItems.map((item, i) => (
                            <div
                                key={i}
                                className="relative break-inside-avoid rounded-[1.5rem] lg:rounded-[2.5rem] overflow-hidden group border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700"
                            >
                                {/* Image Overlay Contol */}
                                <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent transition-opacity duration-500 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-6 lg:p-10">
                                    <div className="space-y-3 sm:space-y-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                                        <div className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                            <span className="text-[10px] font-bold text-white uppercase tracking-widest">{item.category}</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-white font-display tracking-tight leading-tight">{item.title}</h3>
                                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                            <div className="flex items-center gap-2 text-white/60 text-[10px] uppercase font-bold tracking-widest">
                                                <MapPin className="w-3 h-3 text-primary" />
                                                {item.location}
                                            </div>
                                            <div className="text-white/60 text-[10px] uppercase font-bold tracking-widest">
                                                {item.year}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Button */}
                                    <div className="absolute top-8 right-8 w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-900 scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                                        <Maximize2 className="w-5 h-5" />
                                    </div>
                                </div>

                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={800}
                                    height={1000}
                                    className="w-full object-cover group-hover:scale-105 transition-all duration-1000"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Empty State Check */}
                    {filteredItems.length === 0 && (
                        <div className="py-40 text-center space-y-6">
                            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mx-auto">
                                <ImageIcon className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-400 font-display uppercase tracking-widest">No items found in this category.</h3>
                        </div>
                    )}

                </div>
            </section>

            {/* SECTION 3: RECOGNITION - Strategic Accolades Mural */}
            <section className="py-24 lg:py-48 bg-slate-950 relative overflow-hidden text-white">
                {/* Immersive Background Visual */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(253,70,2,0.1),transparent_70%)]"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-3 gap-12 lg:gap-20">

                        {/* Column 1: The Statement */}
                        <div className="lg:col-span-1 space-y-8 animate-fade-in-left">
                            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10">
                                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                                    <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary font-display">Recognition</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight font-display leading-tight">
                                Excellence <br />
                                <span className="text-primary italic font-semibold">Acknowledged.</span>
                            </h2>
                            <p className="text-slate-400 text-lg leading-relaxed font-normal font-sans">
                                Our commitment to integrity and innovation has earned RMK Group benchmarks of excellence across industrial and social sectors.
                            </p>
                        </div>

                        {/* Column 2 & 3: The Pillars Grid */}
                        <div className="lg:col-span-2 grid sm:grid-cols-3 gap-8 animate-fade-in-up delay-200">
                            {[
                                { title: "Industrial Leaders", desc: "Setting benchmarks in global workforce supply.", icon: Trophy, id: "01" },
                                { title: "Social Pioneers", desc: "25+ years of rural community empowerment.", icon: Heart, id: "02" },
                                { title: "Cinema Excellence", desc: "Recognizing talent through FILMDO awards.", icon: Film, id: "03" }
                            ].map((item, i) => (
                                <div key={i} className="group relative p-8 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-4">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[5rem] group-hover:bg-primary/10 transition-colors"></div>
                                    <div className="relative z-10 space-y-12">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <item.icon className="w-7 h-7" />
                                        </div>
                                        <div>
                                            <span className="text-4xl font-black text-white/5 font-display group-hover:text-primary/20 transition-colors mb-4 block">{item.id}</span>
                                            <h4 className="text-2xl font-bold text-white mb-2 font-display tracking-tight">{item.title}</h4>
                                            <p className="text-slate-500 text-sm md:text-base leading-relaxed font-sans">{item.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* FINAL CTA: JOIN THE JOURNEY */}
            <section className="py-24 lg:py-40 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-10 animate-fade-in-up">
                    <h2 className="text-4xl lg:text-7xl font-bold text-slate-950 font-display tracking-tight leading-tight">
                        Be Part of our <br />
                        <span className="text-primary italic font-semibold">Future Gallery?</span>
                    </h2>
                    <p className="text-slate-500 text-lg lg:text-xl font-normal font-sans max-w-2xl mx-auto leading-relaxed">
                        We are continuing to build, innovate, and serve. Join us as a partner and help us shape the milestones of tomorrow.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6 pt-4">
                        <AnimatedButton href="/contact#contact-form" className="px-8 py-4 rounded-2xl font-display">
                            Partner With Us
                        </AnimatedButton>
                        <AnimatedButton href="/services" className="px-8 py-4 rounded-2xl font-display" variant="outline">
                            Explore Services
                        </AnimatedButton>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

// Re-using Award from lucide-react (missing in original imports but needed for consistency)
function Award({ className }: { className?: string }) {
    return <Trophy className={className} />;
}
