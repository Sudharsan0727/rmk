'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, Globe, MessageSquare, Clock, ShieldCheck, Share2, Check, ArrowRight, Loader2 } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import { useState, useRef } from "react";
import emailjs from '@emailjs/browser';

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const form = useRef<HTMLFormElement>(null);

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!form.current) return;

        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const result = await emailjs.sendForm(
                'service_xc5dgru',
                'template_ukog2mn',
                form.current,
                '6rtJ8mD3oZ606Xac4'
            );

            if (result.text === 'OK') {
                setSubmitStatus('success');
                form.current.reset();
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error('EmailJS Error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen bg-white selection:bg-primary/30 selection:text-white">
            <Navbar />

            {/* SECTION 1: HERO - About aligned Style */}
            <section className="relative h-[450px] lg:h-[550px] w-full flex items-center overflow-hidden bg-[#0a1d37]">
                {/* Background: Blue Gradient with Tech Overlays */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0a1d37] via-[#0a1d37]/90 to-transparent z-10"></div>
                    <Image
                        src="/Contact_banner.png"
                        alt="RMK Global Contact"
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
                            <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Contact Us</span>
                        </nav>

                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight font-display text-left">
                                Let's Start a <br />
                                <span className="text-primary italic font-semibold">Success Dialogue.</span>
                            </h1>
                            <div className="w-24 h-1.5 bg-primary rounded-full"></div>
                        </div>

                        <p className="text-slate-300 text-lg lg:text-xl font-normal leading-relaxed max-w-2xl pt-4 font-sans text-left">
                            Whether you're looking for global workforce solutions, industrial mapping, or strategic investment, our executive team is ready.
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

            {/* SECTION 2: INTERACTION HUB - Command Center Layout */}
            <section className="py-24 lg:py-40 relative bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">

                        {/* Left: Contact Tiles (Col Span 5) */}
                        <div className="lg:col-span-5 space-y-10 animate-fade-in-left">
                            <div className="space-y-6">
                                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200">
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 font-display">Communication Channels</span>
                                </div>
                                <h3 className="text-3xl lg:text-4xl font-bold text-slate-950 font-display tracking-tight leading-tight">Interaction Points</h3>
                            </div>

                            <div className="grid gap-6">
                                {/* Office Locations Tile */}
                                <div className="group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all duration-500 hover:shadow-xl relative overflow-hidden animate-fade-in-up delay-200">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-bl-[100%] z-0 transition-transform group-hover:scale-150 duration-700"></div>
                                    <div className="relative z-10 space-y-8">
                                        <div>
                                            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                                                <MapPin className="w-6 h-6" />
                                            </div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-4 font-display">Head Office</h4>
                                            <div className="space-y-1">
                                                <p className="text-slate-600 font-bold font-display text-sm">RMK GROUP OF COMPANY</p>
                                                <p className="text-slate-500 font-normal text-sm font-sans">
                                                    NO.174, BHARATHIDASAN STREET,<br />
                                                    VGN SHANTHI NAGAR, AMBATTUR,<br />
                                                    CHENNAI - 600 058.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="pt-6 border-t border-slate-200">
                                            <h4 className="text-xl font-bold text-slate-900 mb-4 font-display">Branch Office</h4>
                                            <div className="space-y-1">
                                                <p className="text-slate-500 font-normal text-sm font-sans">
                                                    NO. 54/60, F4, 1st Floor,<br />
                                                    South Sivan Kovil Street, Vadapalani,<br />
                                                    Chennai - 600 026.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Digital Lines Tile */}
                                <div className="group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all duration-500 hover:shadow-xl hover:bg-white animate-fade-in-up delay-300">
                                    <div className="flex items-start gap-6 mb-8 border-b border-slate-200 pb-8">
                                        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary shrink-0">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900 mb-2 font-display">Email Portfolio</h4>
                                            <p className="text-slate-500 text-sm font-sans underline decoration-primary/30 underline-offset-4">contact@rmkgroupofcompany.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-6">
                                        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary shrink-0">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900 mb-2 font-display">Direct Engagement</h4>
                                            <p className="text-slate-900 font-bold text-sm font-display mb-1">+91 70109 19877</p>
                                            <p className="text-slate-500 text-xs font-sans">Operational Hours: 09:00 - 18:00 IST</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Trust Tile */}
                                <div className="p-8 rounded-[2.5rem] bg-[#0a1d37] text-white overflow-hidden relative group animate-fade-in-up delay-400">
                                    <div className="absolute -right-6 -top-6 text-white/5 opacity-50">
                                        <ShieldCheck className="w-32 h-32" />
                                    </div>
                                    <div className="relative z-10 flex gap-4 items-start">
                                        <ShieldCheck className="w-6 h-6 text-primary shrink-0 mt-1" />
                                        <div>
                                            <h4 className="text-lg font-bold font-display mb-2">Registration & Compliance</h4>
                                            <div className="text-slate-400 text-xs leading-relaxed font-sans opacity-80 space-y-1">
                                                <p><span className="text-primary font-bold">Reg No:</span> 4- 232 / 2020</p>
                                                <p><span className="text-primary font-bold">Date:</span> 13.10.2020</p>
                                                <p><span className="text-primary font-bold">Office:</span> Ambattur Sub Registrar Office</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: The Dark Form Console (Col Span 7) */}
                        <div id="contact-form" className="lg:col-span-7 relative animate-fade-in-up delay-300 scroll-mt-32">
                            <div className="relative rounded-[2.5rem] lg:rounded-[3.5rem] bg-slate-950 p-6 sm:p-10 lg:p-14 overflow-hidden shadow-2xl shadow-slate-900/20">
                                {/* Decorative Gradients */}
                                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
                                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

                                <div className="relative z-10">
                                    <div className="space-y-4 mb-12">
                                        <h3 className="text-3xl lg:text-4xl font-bold text-white font-display tracking-tight">Send a Message</h3>
                                        <div className="w-16 h-1 bg-primary rounded-full"></div>
                                        <p className="text-slate-400 font-sans font-normal text-sm">Fields marked with an asterisk are required for triage.</p>
                                    </div>

                                    <form ref={form} className="space-y-8" onSubmit={handleFormSubmit}>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 font-display">Full Name *</label>
                                                <input name="user_name" type="text" placeholder="John Doe" className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:bg-white/10 focus:border-primary/50 text-white placeholder:text-white/20 transition-all font-sans" required />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 font-display">Corporate Email *</label>
                                                <input name="user_email" type="email" placeholder="john@company.com" className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:bg-white/10 focus:border-primary/50 text-white placeholder:text-white/20 transition-all font-sans" required />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 font-display">Sector Focus</label>
                                                <div className="relative">
                                                    <select name="sector" className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:bg-white/10 focus:border-primary/50 text-white transition-all font-sans appearance-none" defaultValue="">
                                                        <option value="" disabled className="bg-slate-900 text-slate-400">Select an option</option>
                                                        <option className="bg-slate-900">Global Manpower Inquiry</option>
                                                        <option className="bg-slate-900">Real Estate Opportunity</option>
                                                        <option className="bg-slate-900">Cinema Production Partnership</option>
                                                        <option className="bg-slate-900">General Consultancy</option>
                                                    </select>
                                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                                        <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-slate-500"></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 font-display">Phone Support</label>
                                                <input name="phone" type="tel" placeholder="+91 98765 43210" className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:bg-white/10 focus:border-primary/50 text-white placeholder:text-white/20 transition-all font-sans" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 font-display">Narrative / Detailed vision *</label>
                                            <textarea name="message" rows={5} placeholder="How can we build value together?" className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:bg-white/10 focus:border-primary/50 text-white placeholder:text-white/20 transition-all font-sans resize-none" required></textarea>
                                        </div>

                                        {submitStatus === 'success' && (
                                            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium animate-fade-in">
                                                Thank you! Your message has been transmitted successfully. Our team will contact you shortly.
                                            </div>
                                        )}

                                        {submitStatus === 'error' && (
                                            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium animate-fade-in">
                                                Transmission failed. Please try again or contact us directly via email.
                                            </div>
                                        )}

                                        <div className="pt-2">
                                            <AnimatedButton type="submit" className="w-full py-5 rounded-2xl uppercase tracking-widest" disabled={isSubmitting}>
                                                {isSubmitting ? (
                                                    <span className="flex items-center gap-2">
                                                        Transmitting...
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                    </span>
                                                ) : (
                                                    <>
                                                        Transmit Request
                                                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                                                    </>
                                                )}
                                            </AnimatedButton>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* SECTION 3: CORPORATE PLEDGE - Integrity & Vision */}
            <section className="py-24 lg:py-40 bg-slate-950 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">

                        {/* Narrative Left */}
                        <div className="lg:w-1/2 space-y-8 animate-fade-in-left">
                            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 font-display">Our Promise</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight font-display">
                                Built on Trust. <br />
                                <span className="text-primary italic font-semibold">Driven by Ethics.</span>
                            </h2>
                            <p className="text-slate-400 text-lg leading-relaxed font-sans font-light">
                                At RMK Group, every partnership is founded on a bedrock of transparency. We pledge 100% statutory compliance in recruitment, finance, and real estate operations, ensuring your journey with us is secure and sustainable.
                            </p>
                            <div className="pt-4">
                                <div className="inline-flex items-center gap-8">
                                    <div className="space-y-1">
                                        <div className="text-3xl font-black text-white font-display">25+</div>
                                        <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Years of Trust</div>
                                    </div>
                                    <div className="w-px h-12 bg-white/10"></div>
                                    <div className="space-y-1">
                                        <div className="text-3xl font-black text-white font-display">100%</div>
                                        <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Compliance Rate</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visual Right - Signature Card */}
                        <div className="lg:w-1/2 w-full animate-fade-in-up delay-200">
                            <div className="relative p-10 lg:p-14 rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-sm">
                                <div className="absolute top-0 right-0 p-8 opacity-20">
                                    <ShieldCheck className="w-24 h-24 text-white" />
                                </div>
                                <div className="space-y-6 relative z-10">
                                    <p className="text-xl lg:text-2xl text-white font-display font-bold leading-relaxed">
                                        "Our mission is not just to scale industries, but to elevate the communities and standards within them."
                                    </p>
                                    <div className="flex items-center gap-4 pt-4">
                                        <div className="relative w-12 h-12 rounded-full bg-white border border-slate-700 overflow-hidden">
                                            <Image
                                                src="/logo.png"
                                                alt="RMK Group Logo"
                                                fill
                                                className="object-contain p-2"
                                            />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-white font-display uppercase tracking-widest">Executive Board</div>
                                            <div className="text-xs text-primary font-bold uppercase tracking-widest">RMK Group</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* SECTION 4: INTERACTIVE MAP - Global Coordinates */}
            <section className="h-[600px] w-full relative grayscale hover:grayscale-0 transition-grayscale duration-700 animate-fade-in-up">
                <iframe
                    src="https://maps.google.com/maps?q=NO.174,%20BHARATHIDASAN%20STREET,%20VGN%20SHANTHI%20NAGAR,%20AMBATTUR,%20CHENNAI%20-%20600%20058&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                ></iframe>

                {/* Floating HQ Card */}
                <div className="absolute top-10 left-10 lg:top-20 lg:left-20 bg-white p-8 rounded-[2rem] shadow-2xl max-w-sm border border-slate-100 hidden md:block">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block font-display">Headquarters</span>
                            <span className="text-lg font-bold text-slate-950 font-display">Chennai Head Office</span>
                        </div>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed font-sans font-normal mb-6">
                        Located in Ambattur, the industrial hub of Chennai, serving as our primary strategic operations center.
                    </p>
                    <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-orange-600 transition-colors"
                    >
                        Get Directions <ArrowRight className="w-3 h-3" />
                    </a>
                </div>
            </section>

            {/* SECTION 5: DIGITAL CONNECTIVITY */}
            <section className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-4 text-center space-y-12 animate-fade-in-up">
                    <div className="inline-flex items-center gap-4 text-slate-300 font-display font-bold uppercase tracking-[0.5em] text-[10px]">
                        <div className="w-12 h-px bg-slate-100"></div>
                        Digital Ecosystem
                        <div className="w-12 h-px bg-slate-100"></div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-10">
                        {[
                            { name: 'Facebook', url: 'https://www.facebook.com/share/1AXTkVKje2/?mibextid=wwXIfr' },
                            { name: 'Instagram', url: 'https://www.instagram.com/rmkgroupofcompany?igsh=NzFjanZyaGJpa2M2' },
                            { name: 'YouTube', url: 'https://youtube.com/@ilaiyavarkkam4472?si=64ny5QpUEpTDsljn' }
                        ].map((social) => (
                            <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-4xl lg:text-5xl font-bold text-slate-200 hover:text-primary transition-all duration-500 font-display tracking-tighter">
                                {social.name}.
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
