'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import {
    Building2, Film, Scale, FileText, PieChart, Users, CheckCircle2, ArrowRight,
    Zap, Rocket, Shield, Check
} from "lucide-react";
import Reveal from '@/components/Reveal';
import AnimatedButton from "@/components/AnimatedButton";

const mainServices = [
    {
        title: "Real Estate Services",
        subtitle: "Property Acquisition & Consulting",
        desc: "We offer trusted real estate solutions, assisting clients with property buying, selling, and consulting, ensuring transparency, legal clarity, and smooth transactions.",
        bullets: ["Buying & Selling", "Property Consulting", "Transparency & Trust", "Smooth Transactions"],
        image: "/Services/Real Estate & Architecture.png",
        icon: Building2,
        color: "text-blue-500",
        bg: "bg-blue-500/5"
    },
    {
        title: "Cinema Production",
        subtitle: "Creative Arts & Event Management",
        desc: "Through our film initiatives and FILMDO association, we support cinema and short film production, talent development, event execution, and platforms that promote emerging creative professionals.",
        bullets: ["Short Film Production", "Talent Development", "Event Strategy", "Creative Platforms"],
        image: "/Services/Media Production & Branding.png",
        icon: Film,
        color: "text-rose-500",
        bg: "bg-rose-500/5"
    },
    {
        title: "Legal Consulting",
        subtitle: "Expert Compliance Advisory",
        desc: "Our legal consulting services provide reliable guidance on legal documentation, compliance, and advisory needs, helping individuals and businesses navigate legal processes with confidence.",
        bullets: ["Documentation Guidance", "Business Compliance", "Legal Advisory", "Confidence in Law"],
        image: "/Services/Business & Legal Consultancy.png",
        icon: Scale,
        color: "text-indigo-500",
        bg: "bg-indigo-500/5"
    },
    {
        title: "Document Writing & Verification",
        subtitle: "Professional Processing Services",
        desc: "We specialize in professional document drafting, verification, and processing services, ensuring accuracy, compliance, and timely execution across personal and business requirements.",
        bullets: ["Document Drafting", "Verification Services", "Accurate Processing", "Timely Execution"],
        image: "/Services/Global Trade & Commodities.png",
        icon: FileText,
        color: "text-emerald-500",
        bg: "bg-emerald-500/5"
    },
    {
        title: "GST Filing & Compliance",
        subtitle: "Efficient Tax Management",
        desc: "We assist businesses with GST registration, filing, returns, and compliance support, helping them meet statutory requirements efficiently and without complexity.",
        bullets: ["GST Registration", "Return & Filing", "Compliance Support", "Complexity Management"],
        image: "/Services/Financial Investment & Growth.png",
        icon: PieChart,
        color: "text-amber-500",
        bg: "bg-amber-500/5"
    },
    {
        title: "Rural & Social Development Initiatives",
        subtitle: "Grassroots Social Impact",
        desc: "Through RDO, we actively engage in rural development programs, organic farming awareness, legal aid camps, community events, and social empowerment initiatives aimed at sustainable growth.",
        bullets: ["Rural Programs", "Organic Farming", "Legal Aid Camps", "Community Events"],
        image: "/Services/Workforce & Global Recruitment.png",
        icon: Users,
        color: "text-primary",
        bg: "bg-primary/5"
    }
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-white selection:bg-primary/30 selection:text-white">
            <Navbar />

            {/* SECTION 1: HERO - Dynamic Service Banner */}
            <section className="relative h-[450px] lg:h-[550px] w-full flex items-center overflow-hidden bg-[#0a1d37]">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0a1d37] via-[#0a1d37]/90 to-transparent z-10"></div>
                    <Image
                        src="/Services/Services_banner.png"
                        alt="RMK Global Services"
                        fill
                        className="object-cover opacity-30"
                    />
                    {/* Tech Graphic Overlays */}
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-0"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-20 w-full">
                    <div className="max-w-3xl space-y-6 animate-fade-in-left">
                        {/* Breadcrumbs */}
                        <nav className="flex items-center gap-3 mb-4">
                            <Link href="/" className="text-xs font-bold uppercase tracking-[0.1em] text-white/50 hover:text-primary transition-colors font-display">Home</Link>
                            <div className="w-4 h-px bg-white/20"></div>
                            <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Services</span>
                        </nav>

                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight font-display">
                                Diversified <br />
                                <span className="text-primary italic font-semibold">Operational</span> Excellence.
                            </h1>
                            <div className="w-24 h-1.5 bg-primary rounded-full"></div>
                        </div>

                        <p className="text-slate-300 text-lg lg:text-xl font-normal leading-relaxed max-w-2xl pt-4 font-sans">
                            Providing a multidisciplinary suite of industrial and professional services designed for global scalability and ethical compliance.
                        </p>
                    </div>
                </div>

                {/* Slanted Bottom Divider */}
                <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-none z-30">
                    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[50px] lg:h-[80px] fill-white">
                        <path d="M1200 120L0 120 1200 0z"></path>
                    </svg>
                </div>
            </section>

            {/* SECTION 2: CORE SERVICE EXPLORATION */}
            <section className="py-24 lg:py-40 bg-white">
                <div className="max-w-7xl mx-auto px-4">

                    {/* Premium Section Header */}
                    <div className="text-center mb-20 lg:mb-32 space-y-6 animate-fade-in-up">
                        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#fff4f0] border border-primary/10 mx-auto">
                            <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Operational Portfolio</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-slate-950 leading-tight tracking-tight font-display">
                            Our Strategic <br />
                            <span className="text-primary italic font-semibold">Service Solutions.</span>
                        </h2>
                    </div>

                    <div className="space-y-16 lg:space-y-32">
                        {mainServices.map((service, i) => (
                            <Reveal key={i} delay={i * 200}>
                                <div className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>

                                    {/* Image Panel with Float Effect */}
                                    <div className="w-full lg:w-1/2 relative group">
                                        <div className="absolute inset-0 bg-primary/10 rounded-[2rem] lg:rounded-[3rem] translate-x-3 translate-y-3 lg:translate-x-4 lg:translate-y-4 -z-10 group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-700"></div>
                                        <div className="relative aspect-video sm:aspect-[4/3] rounded-[2rem] lg:rounded-[3rem] overflow-hidden border-2 border-slate-100 lg:border-2 border-white shadow-2xl">
                                            <Image
                                                src={service.image}
                                                alt={service.title}
                                                fill
                                                className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                                        </div>

                                        {/* Service Icon Badge */}
                                        <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 w-16 h-16 lg:w-24 lg:h-24 rounded-2xl lg:rounded-3xl bg-white shadow-2xl flex items-center justify-center p-3 lg:p-5 z-20">
                                            <div className={`w-full h-full rounded-xl lg:rounded-2xl ${service.bg} flex items-center justify-center ${service.color}`}>
                                                <service.icon className="w-5 h-5 lg:w-8 lg:w-8" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Panel */}
                                    <div className="w-full lg:w-1/2 space-y-6 lg:space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start">
                                        <div className="space-y-4">
                                            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#fff4f0] border border-primary/10 mx-auto lg:mx-0">
                                                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                                                    <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                                                </div>
                                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary font-display">{service.subtitle}</span>
                                            </div>
                                            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-slate-950 tracking-tight font-display leading-tight">
                                                {service.title}
                                            </h2>
                                        </div>

                                        <p className="text-slate-500 text-lg leading-relaxed font-sans font-normal">
                                            {service.desc}
                                        </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {service.bullets.map((bullet, idx) => (
                                                <div key={idx} className="flex items-center gap-3">
                                                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                                    </div>
                                                    <span className="text-sm font-semibold text-slate-700 font-sans">{bullet}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="pt-6">
                                            <Link href="/contact#contact-form" className="inline-flex items-center gap-3 text-primary font-bold uppercase tracking-widest text-xs group">
                                                Partner With This Sector <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                            </Link>
                                        </div>
                                    </div>

                                </div>
                            </Reveal>
                        ))}
                    </div>

                </div>
            </section>

            {/* SECTION 3: DELIVERY PROCESS */}
            <section className="py-24 lg:py-40 bg-slate-950 relative overflow-hidden text-white">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-24 space-y-6 animate-fade-in-up">
                        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 mx-auto">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary font-display">Operational Framework</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight font-display">
                            How We Deliver <br />
                            <span className="text-primary italic font-semibold">Strategic Value.</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 animate-fade-in-up delay-200">
                        {[
                            {
                                id: "01",
                                title: "Analyze & Strategize",
                                desc: "Deep-dive analysis of industrial requirements and market dynamics to build a compliant operational blueprint.",
                                icon: Zap
                            },
                            {
                                id: "02",
                                title: "Execute & Scale",
                                desc: "Rapid deployment of resources and technology through our global network to ensure timely project scaling.",
                                icon: Rocket
                            },
                            {
                                id: "03",
                                title: "Monitor & Perfect",
                                desc: "Continuous quality assessment and ethical audits to maintain the RMK standard of industrial excellence.",
                                icon: Shield
                            }
                        ].map((step, i) => (
                            <div key={i} className="group p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-all">
                                <div className="flex items-center justify-between mb-10">
                                    <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                                        <step.icon className="w-7 h-7" />
                                    </div>
                                    <span className="text-4xl font-black text-white/5 font-display group-hover:text-primary/20 transition-colors">{step.id}</span>
                                </div>
                                <h4 className="text-2xl font-bold text-white mb-4 font-display">{step.title}</h4>
                                <p className="text-slate-400 text-sm leading-relaxed font-sans font-normal">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="py-24 lg:py-40 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-10 animate-fade-in-up">
                    <h2 className="text-4xl lg:text-7xl font-bold text-slate-950 font-display tracking-tight leading-tight">
                        Ready to Start your <br />
                        <span className="text-primary italic font-semibold">Success Journey?</span>
                    </h2>
                    <p className="text-slate-500 text-lg lg:text-xl font-normal font-sans max-w-2xl mx-auto leading-relaxed">
                        Connect with the RMK Group today and let's build a future founded on innovation and integrity.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6 pt-4">
                        <AnimatedButton href="/contact#contact-form" className="px-8 py-4 rounded-2xl font-display">
                            Connect Now
                        </AnimatedButton>
                        <AnimatedButton href="/about" className="px-8 py-4 rounded-2xl font-display" variant="outline">
                            Our Journey
                        </AnimatedButton>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
