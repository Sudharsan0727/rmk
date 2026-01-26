import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import {
    Shield, Target, Heart, Zap, Globe, Users, Award,
    TrendingUp, CheckCircle2, ArrowRight, Eye, Rocket,
    Scale, Film, FileText, Landmark, Trophy, Sprout,
    Calendar, MapPin, Check
} from "lucide-react";
import Reveal from '@/components/Reveal';
import AnimatedButton from "@/components/AnimatedButton";

export const metadata: Metadata = {
    title: "About Us | RMK Group of Company",
    description: "Learn about the 25+ year legacy of RMK Group of Company. A global conglomerate built on trust, integrity, and a vision for sustainable industrial and social growth.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50 selection:bg-primary/30 selection:text-white">
            <Navbar />

            {/* SECTION 1: HERO - Ednex Inspired Style */}
            <section className="relative h-[450px] lg:h-[550px] w-full flex items-center overflow-hidden bg-[#0a1d37]">
                {/* Background: Blue Gradient with Tech Overlays */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0a1d37] via-[#0a1d37]/90 to-transparent z-10"></div>
                    <Image
                        src="/about_assets/about_banner.png"
                        alt="RMK Global Excellence"
                        fill
                        className="object-cover opacity-40 blur-[2px]"
                    />

                    {/* Abstract Ednex-style Graphic Elements */}
                    <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]"></div>

                    {/* Grid Pattern Overlay */}
                    <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-20 w-full">
                    <div className="max-w-3xl space-y-6 animate-fade-in-left">
                        {/* Breadcrumbs Style */}
                        <nav className="flex items-center gap-3 mb-4">
                            <Link href="/" className="text-xs font-bold uppercase tracking-[0.1em] text-white/50 hover:text-primary transition-colors font-display">Home</Link>
                            <div className="w-4 h-px bg-white/20"></div>
                            <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">About Us</span>
                        </nav>

                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight font-display">
                                Empower <br />
                                <span className="text-primary italic font-semibold">your</span> Tomorrow.
                            </h1>
                            <div className="w-24 h-1.5 bg-primary rounded-full"></div>
                        </div>

                        <p className="text-slate-300 text-lg lg:text-xl font-normal leading-relaxed max-w-2xl pt-4">
                            RMK Group is redefining industrial excellence through innovation, integrity, and a global vision for sustainable growth.
                        </p>
                    </div>
                </div>

                {/* Ednex-style Slanted Bottom Divider */}
                <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-none z-30">
                    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[50px] lg:h-[80px] fill-slate-50">
                        <path d="M1200 120L0 120 1200 0z"></path>
                    </svg>
                </div>
            </section>
            {/* SECTION: ABOUT US - Narrative & Vision */}
            <section className="py-24 lg:py-40 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">

                        {/* Left: Tactical Corporate Visuals */}
                        <div className="relative group">
                            <Reveal animation="fade-in-left">
                                <div className="relative aspect-square rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] lg:border-[8px] border-white ring-1 ring-slate-100">
                                    <Image
                                        src="/Land_promotors.png"
                                        alt="RMK Group Corporate Headquarters"
                                        fill
                                        className="object-cover transition-all duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                                </div>
                            </Reveal>

                            {/* Floating Stats Card */}
                            <div className="absolute -bottom-10 -right-10 p-10 rounded-[2.5rem] bg-slate-950 text-white shadow-2xl hidden lg:block">
                                <span className="text-5xl font-bold block mb-1 font-display tracking-tight text-primary">25+</span>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold block">Years of Legacy</span>
                            </div>
                        </div>

                        {/* Right: Narrative Content */}
                        <Reveal delay={200}>
                            <div className="space-y-6">
                                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#fff4f0] border border-primary/10">
                                    <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                                        <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                                    </div>
                                    <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">About Us</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-950 leading-tight tracking-tight font-display">
                                    A Legacy of <br />
                                    <span className="text-primary italic font-semibold">Purposeful Collaboration.</span>
                                </h2>
                                <p className="text-slate-600 text-lg leading-relaxed font-normal font-sans max-w-xl">
                                    Established in 2009, RMK Group has built a distinguished legacy across <span className="text-slate-900 font-semibold">Land Promotion, Document Writing, Legal Consultancy, GST Filing, and Cinema Production.</span> Our journey is defined by a commitment to absolute integrity, professional governance, and sustainable progress in every sector we touch.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-8 pt-4">
                                <div className="space-y-4">
                                    <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                        <TrendingUp className="w-7 h-7" />
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900 font-display">Sustainable Growth</h4>
                                    <p className="text-sm text-slate-500 leading-relaxed font-sans font-normal">Delivering long-term value through scalable industrial solutions and ethical business practices since 2009.</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="w-14 h-14 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                                        <Zap className="w-7 h-7" />
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900 font-display">Strategic Innovation</h4>
                                    <p className="text-sm text-slate-500 leading-relaxed font-sans font-normal">Leveraging global insights and cutting-edge technology to redefine multi-sector excellence.</p>
                                </div>
                            </div>
                        </Reveal>

                    </div>
                </div>
            </section>
            {/* SECTION: STRATEGIC FOUNDATION - Premium Asymmetric Bento Grid */}
            <section className="py-24 lg:py-40 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 relative z-10">

                    {/* Bento Grid Container */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

                        {/* Tile 1: The Narrative Header (Wide) */}
                        <div className="lg:col-span-2">
                            <Reveal>
                                <div className="p-8 sm:p-12 lg:p-16 rounded-[2.5rem] lg:rounded-[3rem] bg-slate-50 border border-slate-100 flex flex-col justify-center space-y-8">
                                    <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white border border-slate-200 w-fit">
                                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600 font-display">Our Purpose</span>
                                    </div>
                                    <h2 className="text-4xl lg:text-6xl font-bold text-slate-950 leading-tight tracking-tight font-display">
                                        A Legacy Built on <br />
                                        <span className="text-primary italic font-semibold">Strategic Intent.</span>
                                    </h2>
                                    <p className="text-slate-500 text-lg leading-relaxed font-normal font-sans max-w-sm">
                                        Understanding our core drivers that steer the RMK Group toward global industrial leadership.
                                    </p>
                                </div>
                            </Reveal>
                        </div>

                        {/* Tile 2: Vision Card (Deep Black) */}
                        <div className="lg:col-span-1">
                            <Reveal delay={200}>
                                <div className="p-8 sm:p-10 rounded-[2.5rem] lg:rounded-[3rem] bg-slate-950 text-white relative group overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all duration-500 min-h-[300px]">
                                    <div className="relative z-10">
                                        <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                                            <Eye className="w-7 h-7" />
                                        </div>
                                        <h3 className="text-2xl font-bold font-display mb-4">The Vision</h3>
                                        <p className="text-slate-400 text-sm leading-relaxed font-normal font-sans">
                                            To be a global benchmark for multi-sector industrial growth, redefining excellence through sustainable development by 2030.
                                        </p>
                                    </div>
                                    <div className="text-primary/20 text-6xl font-black absolute bottom-4 right-8 font-display group-hover:text-primary/40 transition-colors">01</div>
                                </div>
                            </Reveal>
                        </div>

                        {/* Tile 3: Mission Card (Primary Glow) */}
                        <div className="lg:col-span-1">
                            <Reveal delay={300}>
                                <div className="p-8 sm:p-10 rounded-[2.5rem] lg:rounded-[3rem] bg-primary text-white relative group overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all duration-500 min-h-[300px]">
                                    <div className="relative z-10">
                                        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
                                            <Target className="w-7 h-7" />
                                        </div>
                                        <h3 className="text-2xl font-bold font-display mb-4">The Mission</h3>
                                        <p className="text-white/80 text-sm leading-relaxed font-normal font-sans">
                                            To bridge the gap between potential and opportunity by delivering innovative, high-compliance industrial solutions.
                                        </p>
                                    </div>
                                    <div className="text-white/10 text-6xl font-black absolute bottom-4 right-8 font-display group-hover:text-white/30 transition-colors">02</div>
                                </div>
                            </Reveal>
                        </div>

                        {/* Tile 4: High-Impact Visual Mural (Wide Center) */}
                        <div className="lg:col-span-2">
                            <Reveal delay={400}>
                                <div className="relative h-[300px] lg:h-auto min-h-[400px] rounded-[3rem] overflow-hidden group">
                                    <Image
                                        src="/about_assets/core_commitment.png"
                                        alt="Strategic Innovation"
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-10 left-10">
                                        <div className="text-white/60 text-[10px] font-bold uppercase tracking-[0.4em] mb-2">Global Operations</div>
                                        <div className="text-white text-xl font-bold font-display tracking-tight">Structured for Global Scalability</div>
                                    </div>
                                </div>
                            </Reveal>
                        </div>

                        {/* Tile 5: Values & Commitment (Detailed) */}
                        <div className="lg:col-span-2">
                            <Reveal delay={500}>
                                <div className="p-12 rounded-[3rem] bg-slate-50 border border-slate-100 space-y-8">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary">
                                            <Shield className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h4 className="text-2xl font-bold text-slate-900 font-display">Core Commitment</h4>
                                            <p className="text-slate-500 text-sm font-sans font-normal leading-relaxed">Integrity, transparency, and relentless dedication to our partners and community.</p>
                                        </div>
                                    </div>

                                    {/* Core Values Grid */}
                                    <div className="grid md:grid-cols-2 gap-6 pt-4">
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-slate-900 text-sm mb-1">Integrity</h5>
                                                <p className="text-xs text-slate-500 leading-relaxed">Ethical practices in every transaction</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary flex-shrink-0">
                                                <Rocket className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-slate-900 text-sm mb-1">Innovation</h5>
                                                <p className="text-xs text-slate-500 leading-relaxed">Cutting-edge solutions for modern challenges</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 flex-shrink-0">
                                                <Award className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-slate-900 text-sm mb-1">Excellence</h5>
                                                <p className="text-xs text-slate-500 leading-relaxed">Uncompromising quality standards</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                                <Sprout className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-slate-900 text-sm mb-1">Sustainability</h5>
                                                <p className="text-xs text-slate-500 leading-relaxed">Long-term environmental responsibility</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        </div>

                    </div>
                </div>
            </section>

            {/* SECTION 2: OUR CORE SERVICES - Split Bento Style */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <Reveal>
                        <div className="mb-16 space-y-6 text-center">
                            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#fff4f0] border border-primary/10 mx-auto">
                                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                                    <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Sector Expertise</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-950 leading-tight tracking-tight font-display">
                                Our Diverse <br />
                                <span className="text-primary italic font-semibold">Business Portfolio.</span>
                            </h2>
                        </div>
                    </Reveal>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Realtors */}
                        <Reveal delay={200}>
                            <div className="group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
                                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6">
                                    <Landmark className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-tight font-display">RMK Realtors</h3>
                                <p className="text-slate-500 leading-relaxed font-normal font-sans">
                                    Shaping landscapes and building sustainable infrastructures. We provide premium real estate solutions and land development services.
                                </p>
                            </div>
                        </Reveal>

                        {/* Cinema */}
                        <Reveal delay={300}>
                            <div className="group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-blue-500/20 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/5">
                                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:-rotate-6">
                                    <Film className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-tight font-display">RMK Cinema</h3>
                                <p className="text-slate-500 leading-relaxed font-normal font-sans">
                                    From production to promotion, we nurture cinematic talent and bring compelling stories to life through RMK Cinema Production.
                                </p>
                            </div>
                        </Reveal>

                        {/* Legal */}
                        <Reveal delay={400}>
                            <div className="group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-emerald-500/20 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/5">
                                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-emerald-600 mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all transform group-hover:rotate-6">
                                    <Scale className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-tight font-display">Legal & Compliance</h3>
                                <p className="text-slate-500 leading-relaxed font-normal font-sans">
                                    Expert legal consultancy, GST filing, and professional document writing services to ensure your business stays compliant.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* SECTION 3: SOCIAL IMPACT (NGOs) - High Impact Dark Section */}
            <section className="py-24 lg:py-32 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(253,70,2,0.15),transparent_50%)]"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="animate-fade-in-left">
                            <div className="mb-8 space-y-6">
                                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/10 border border-white/10">
                                    <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                                        <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                                    </div>
                                    <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Our Social Mission</span>
                                </div>
                                <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight font-display">
                                    Giving Back <br />
                                    <span className="text-primary italic font-semibold">to the Roots.</span>
                                </h2>
                            </div>
                            <p className="text-slate-400 text-lg mb-12 font-normal leading-relaxed font-sans">
                                Beyond business, RMK Group is deeply committed to social welfare. We operate specialized organizations to address rural needs and creative growth.
                            </p>

                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                        <Sprout className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2 uppercase tracking-wide font-display">RDO</h4>
                                        <p className="text-slate-400 text-sm leading-relaxed font-normal">Rural Development Organization focusing on agricultural innovation and rural community empowerment since 2009.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                                        <Award className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2 uppercase tracking-wide font-display">FILMDO</h4>
                                        <p className="text-slate-400 text-sm leading-relaxed font-light">Film Development Organization dedicated to recognizing and awarding short film talent across the region.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative animate-fade-in-up delay-200">
                            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 relative">
                                <Image
                                    src="/rural-development-ai-v2.png"
                                    alt="Community Impact"
                                    fill
                                    className="object-cover transition-all duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                                <div className="absolute bottom-10 left-10 right-10 p-8 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20">
                                    <p className="text-white italic text-lg text-center font-normal font-sans">
                                        "Our mission is to bridge the gap between rural potential and global opportunities."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4: IMPACT TIMELINE - Modern Architectural Rail */}
            <section className="py-24 lg:py-48 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 relative z-10">

                    {/* Centered Premium Header */}
                    <div className="text-center mb-32 space-y-6 animate-fade-in-up">
                        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#fff4f0] border border-primary/10 mx-auto">
                            <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Our Journey</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-slate-950 leading-tight tracking-tight font-display">
                            Milestones of <br />
                            <span className="text-primary italic font-semibold">Impactful Growth.</span>
                        </h2>
                    </div>

                    <div className="relative max-w-5xl mx-auto">
                        {/* Vertical Progress Rail */}
                        <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-slate-200 hidden md:block"></div>

                        <div className="space-y-24">
                            {[
                                {
                                    year: "2024",
                                    title: "Cricket Tournament",
                                    location: "Kadambankulam",
                                    desc: "Hosted a grand tournament with 45+ teams. Graced by Mrs. K. Parvathi (Town Panchayat Chairman) and other dignitaries.",
                                    icon: Trophy,
                                    side: "left"
                                },
                                {
                                    year: "2023",
                                    title: "Samatthuva Pongal",
                                    location: "Koyambedu, Chennai",
                                    desc: "Large scale celebration with traders and students. Chief Guest: Hon'ble MLA Mrs. Tamilarasi Ravikumar.",
                                    icon: Calendar,
                                    side: "right"
                                },
                                {
                                    year: "2019",
                                    title: "Short Film Awards",
                                    location: "Cinema Directors Union Office",
                                    desc: "Celebrated 100+ short films. Chief Guest: Director Mr. R.K. Selvamani and Mr. Udhayakumar.",
                                    icon: Award,
                                    side: "left"
                                },
                                {
                                    year: "2016",
                                    title: "Organic Farming Assembly",
                                    location: "Mulakaraipatty",
                                    desc: "Drew 2000+ farmers. Supported by Tirunelveli M.P Mr. Ramasubbu and local leaders.",
                                    icon: Sprout,
                                    side: "right"
                                },
                                {
                                    year: "2009",
                                    title: "Legal Camps",
                                    location: "Rural Tirunelveli",
                                    desc: "The foundation of RMK Group. Provided free legal advice and established farmers' support networks across the region.",
                                    icon: Users,
                                    side: "left"
                                }
                            ].map((event, i) => (
                                <div key={i} className={`relative flex flex-col md:flex-row items-center gap-12 group ${event.side === 'right' ? 'md:flex-row-reverse' : ''} animate-fade-in-up`} style={{ animationDelay: `${i * 150}ms` }}>

                                    {/* Architectural Year Watermark */}
                                    <div className={`absolute top-0 opacity-[0.04] text-[12rem] font-black font-display pointer-events-none select-none hidden lg:block ${event.side === 'left' ? 'left-0' : 'right-0'}`}>
                                        {event.year}
                                    </div>

                                    {/* The Card Content */}
                                    <div className="w-full md:w-[45%]">
                                        <div className="p-6 sm:p-10 rounded-[2rem] lg:rounded-[3rem] bg-white border border-slate-100 shadow-xl group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-700 relative z-10 overflow-hidden">
                                            {/* Accent Gradient */}
                                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[5rem] -z-0"></div>

                                            <div className="relative z-10">
                                                <div className="flex items-center gap-4 mb-6">
                                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                        <event.icon className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <span className="text-xs font-bold text-primary uppercase tracking-widest font-display">{event.year}</span>
                                                        <div className="flex items-center gap-1 text-slate-400">
                                                            <MapPin className="w-3 h-3" />
                                                            <span className="text-[10px] font-bold uppercase tracking-widest">{event.location}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <h3 className="text-2xl font-bold text-slate-950 mb-4 font-display leading-tight">{event.title}</h3>
                                                <p className="text-slate-500 font-sans font-normal leading-relaxed">{event.desc}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Rail Node Indicator */}
                                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-10 w-8 h-8 rounded-full bg-white border-[6px] border-primary shadow-xl z-20 group-hover:scale-125 transition-transform duration-500"></div>

                                    <div className="w-full md:w-[45%]"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA: THANK YOU */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center text-primary mx-auto mb-8 animate-bounce">
                        <Heart className="w-10 h-10 fill-primary" />
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-8 tracking-tight font-display">Part of a Greater Journey.</h2>
                    <p className="text-slate-500 text-lg mb-12 font-normal leading-relaxed font-sans">
                        RMK Group continues to grow, innovate, and serve. We thank all our partners, community leaders, and the people for being part of our story.
                    </p>
                    <div className="flex justify-center gap-4">
                        <AnimatedButton href="/contact#contact-form" className="px-8 py-4 rounded-2xl">
                            Connect With Us
                        </AnimatedButton>
                    </div>
                    <p className="mt-12 text-[10px] uppercase font-bold tracking-[0.5em] text-slate-300">www.rmkgroupofcompany.com</p>
                </div>
            </section>

            <Footer />
        </main>
    );
}
