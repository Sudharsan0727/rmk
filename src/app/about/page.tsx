import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Shield, Target, Heart, Zap, Globe, Users, Award, TrendingUp, CheckCircle2, ArrowDown } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white selection:bg-primary/30 selection:text-white">
            <Navbar />

            {/* SECTION 1: THE IMPACT HERO */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950">
                <div className="absolute inset-0 z-0 scale-110">
                    <Image
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2340&auto=format&fit=crop"
                        alt="Corporate Excellence"
                        fill
                        className="object-cover opacity-30 mix-blend-luminosity"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-primary font-bold tracking-[0.5em] mb-6 text-xs uppercase animate-pulse">Legacy of Excellence</h2>
                    <h1 className="text-4xl lg:text-7xl font-black text-white leading-tight mb-8 tracking-tighter">
                        RMK <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-500 to-orange-600">GROUP.</span>
                    </h1>
                    <p className="text-lg lg:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-12">
                        A globally diversified conglomerate building the future through integrity, innovation, and unwavering compliance.
                    </p>
                    <div className="flex justify-center">
                        <div className="w-12 h-20 border-2 border-white/20 rounded-full flex justify-center p-2">
                            <div className="w-1 h-3 bg-primary rounded-full animate-bounce"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: THE PHILOSOPHY (Bento Grid Style) */}
            <section className="py-24 lg:py-40 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid lg:grid-cols-12 gap-8">

                        {/* Main Statement */}
                        <div className="lg:col-span-8 group relative bg-slate-50 p-12 lg:p-20 rounded-[4rem] overflow-hidden">
                            <div className="absolute top-0 right-0 p-12">
                                <Target className="w-16 h-16 text-primary/10 group-hover:rotate-12 transition-transform duration-700" />
                            </div>
                            <h3 className="text-sm font-black text-primary uppercase tracking-widest mb-10">Our Philosophy</h3>
                            <h4 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-[1.1] mb-8">
                                We don’t just manage businesses. We nurture <span className="text-primary italic">ecosystems.</span>
                            </h4>
                            <p className="text-xl text-slate-500 font-light leading-relaxed max-w-2xl">
                                Since 2005, RMK Group has operated on a simple yet profound principle: Unified strength. By integrating diverse industries—from finance to security—we create a synergistic environment where stability drives growth.
                            </p>
                        </div>

                        {/* Side Stat */}
                        <div className="lg:col-span-4 bg-primary p-12 rounded-[4rem] text-white flex flex-col justify-between group overflow-hidden relative">
                            <Globe className="absolute -bottom-10 -right-10 w-40 h-40 text-black/10 group-hover:scale-125 transition-transform duration-1000" />
                            <h3 className="text-sm font-black uppercase tracking-widest text-white/60">Global Reach</h3>
                            <div>
                                <p className="text-8xl font-black mb-2">15+</p>
                                <p className="text-xl font-bold">Nations Connected</p>
                            </div>
                            <div className="mt-10 pt-10 border-t border-white/20">
                                <p className="text-white/80 font-light italic">"Strategic presence across 3 continents, delivering excellence at scale."</p>
                            </div>
                        </div>

                        {/* More Stats */}
                        <div className="lg:col-span-4 bg-slate-900 p-12 rounded-[4rem] text-white group">
                            <Users className="w-12 h-12 text-primary mb-8" />
                            <p className="text-6xl font-black mb-2">5K+</p>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Empowered Professionals</p>
                        </div>

                        <div className="lg:col-span-8 bg-slate-50 p-12 lg:p-20 rounded-[4rem] group border border-slate-100">
                            <div className="flex flex-col md:flex-row gap-12 items-center">
                                <div className="flex-1">
                                    <h4 className="text-3xl font-bold text-slate-900 mb-6">Uncompromising Compliance</h4>
                                    <p className="text-slate-500 font-light leading-relaxed text-lg">
                                        Registration and ethical operations are the bedrock of our group. We maintain 100% regulatory standard adherence across all global subsidiaries.
                                    </p>
                                </div>
                                <div className="w-full md:w-64 h-64 bg-white rounded-[3rem] shadow-xl flex items-center justify-center p-8 border border-slate-50 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <Shield className="w-24 h-24 text-primary relative z-10" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* SECTION 3: THE TIMELINE JOURNEY (Cinematic Vertical) */}
            <section className="py-24 lg:py-40 bg-slate-50">
                <div className="max-w-5xl mx-auto px-4">
                    <div className="text-center mb-32">
                        <h2 className="text-primary font-bold tracking-[0.4em] mb-4 text-xs uppercase">The RMK Timeline</h2>
                        <h3 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 tracking-tight">Two Decades of Ascent</h3>
                        <div className="w-24 h-1.5 bg-primary mx-auto"></div>
                    </div>

                    <div className="relative">
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-slate-200"></div>

                        <div className="space-y-40">
                            {[
                                { year: "2005", title: "The Foundation", desc: "RMK Group established with a core focus on workforce management and security in regional markets." },
                                { year: "2012", title: "Global Expansion", desc: "First international subsidiary opened, marking our entry into the Middle East financial sector." },
                                { year: "2018", title: "Industrial Diversification", desc: "Significant expansion into Real Estate and Asset Management with a $500M portfolio launch." },
                                { year: "2024", title: "Digital Transformation", desc: "Integrated AI-driven operations across all verticals, redefining efficiency and compliance standards." }
                            ].map((step, i) => (
                                <div key={i} className={`relative flex items-center justify-between group ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                                    {/* Floating Year */}
                                    <div className="absolute left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-white border-2 border-slate-100 shadow-xl flex items-center justify-center z-10 group-hover:bg-primary group-hover:border-primary group-hover:scale-110 transition-all duration-500">
                                        <span className="text-sm font-black text-slate-900 group-hover:text-white transition-colors">{step.year}</span>
                                    </div>

                                    <div className={`w-[42%] ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                        <h4 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">{step.title}</h4>
                                        <p className="text-lg text-slate-500 font-light leading-relaxed">{step.desc}</p>
                                    </div>

                                    <div className="w-[42%] h-40 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] transition-all overflow-hidden relative">
                                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <div className="w-full h-full flex items-center justify-center text-slate-200 group-hover:text-primary/20 transition-colors">
                                            <Zap className="w-20 h-20 rotate-12" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4: THE FOUNDATION (Values with Visuals) */}
            <section className="py-24 lg:py-40 bg-slate-950 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2340&auto=format&fit=crop')] bg-cover bg-center opacity-5 grayscale"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <div>
                            <h2 className="text-primary font-bold tracking-[0.4em] mb-4 text-xs uppercase">Core Principles</h2>
                            <h3 className="text-5xl lg:text-7xl font-bold text-white mb-8 tracking-tighter">The RMK Ethics <span className="text-primary">Standard.</span></h3>
                            <p className="text-xl text-slate-400 font-light leading-relaxed mb-12">
                                Our leadership is defined by an unbreakable commitment to the values that built this company. We don’t compromise on trust.
                            </p>

                            <div className="grid grid-cols-2 gap-8">
                                {[
                                    { icon: Shield, label: "Integrity" },
                                    { icon: Heart, label: "Empathy" },
                                    { icon: Zap, label: "Agility" },
                                    { icon: Award, label: "Quality" }
                                ].map((val, i) => (
                                    <div key={i} className="flex items-center gap-4 group">
                                        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary border border-white/10 group-hover:bg-primary group-hover:text-white transition-all">
                                            <val.icon className="w-6 h-6" />
                                        </div>
                                        <span className="text-lg font-bold text-white tracking-widest uppercase">{val.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative aspect-square rounded-[4rem] overflow-hidden border-8 border-white/5 shadow-2xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2348&auto=format&fit=crop"
                                    alt="Collective Success"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Decorative element */}
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary rounded-full blur-[80px] opacity-30"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5: FINAL CALL TO ACTION */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="relative bg-[#0F172A] rounded-[4rem] p-12 lg:p-24 text-center text-white overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent"></div>
                        <div className="relative z-10">
                            <h2 className="text-4xl lg:text-7xl font-bold mb-8 tracking-tight">Your future partner in <br /> global <span className="text-primary italic">excellence.</span></h2>
                            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                                RMK Group is always looking for strategic partnerships and visionary talent. Let’s create value together.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                <a href="/#contact" className="px-12 py-5 bg-primary text-white rounded-2xl font-black hover:bg-orange-600 hover:-translate-y-1 transition-all shadow-xl shadow-primary/20">
                                    Start a Conversation
                                </a>
                                <a href="/#ventures" className="px-12 py-5 bg-white/5 border-2 border-white/10 text-white rounded-2xl font-black hover:bg-white hover:text-slate-900 hover:-translate-y-1 transition-all">
                                    Explore Ventures
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
