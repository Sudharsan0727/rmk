import Link from "next/link";
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ArrowRight, ShieldCheck, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#030712] relative overflow-hidden pt-24 pb-12">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px]"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-20 mb-20">

                    {/* Brand Section (Col Span 4) */}
                    <div className="lg:col-span-4 space-y-8 flex flex-col items-center md:items-start text-center md:text-left">
                        <Link href="/" className="inline-block group">
                            <div className="relative w-32 h-14 md:w-40 md:h-16 transition-transform duration-500 group-hover:scale-105">
                                <Image
                                    src="/rmk-logo-full.png"
                                    alt="RMK Group Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </Link>

                        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                            A global conglomerate defining the future of industrial excellence through innovation, professional governance, and sustainable community empowerment across 25+ years of legacy.
                        </p>

                        <div className="flex items-center gap-3">
                            {[
                                { Icon: Facebook, href: "https://www.facebook.com/share/1AXTkVKje2/?mibextid=wwXIfr" },
                                { Icon: Instagram, href: "https://www.instagram.com/rmkgroupofcompany?igsh=NzFjanZyaGJpa2M2" },
                                { Icon: Youtube, href: "https://youtube.com/@ilaiyavarkkam4472?si=64ny5QpUEpTDsljn" }
                            ].map(({ Icon, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 group"
                                >
                                    <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                                </a>
                            ))}
                        </div>

                        {/* Registration Badge (Footer Small) */}
                        <div className="pt-4 flex items-center gap-3 text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] border-t border-white/5 w-full justify-center md:justify-start">
                            <ShieldCheck className="w-4 h-4 text-primary" />
                            <span>Reg No: 4- 232 / 2020</span>
                        </div>
                    </div>

                    {/* Navigation Columns (Col Span 5 Total) */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-8 w-full">
                        <div className="space-y-8">
                            <h3 className="text-white text-xs font-bold uppercase tracking-[0.3em] font-display flex items-center gap-2">
                                <span className="w-4 h-px bg-primary"></span> Company
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    { name: 'Home', href: '/' },
                                    { name: 'About Us', href: '/about' },
                                    { name: 'Services', href: '/services' },
                                    { name: 'Visual Gallery', href: '/gallery' },
                                    { name: 'Industrial Alliances', href: '/#alliances' },
                                    { name: 'Contact Hub', href: '/contact' }
                                ].map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            className="text-slate-400 hover:text-primary text-sm font-medium transition-all duration-300 flex items-center gap-0 hover:gap-2 group"
                                        >
                                            <ArrowRight className="w-0 h-3 group-hover:w-3 opacity-0 group-hover:opacity-100 transition-all text-primary" />
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-8">
                            <h3 className="text-white text-xs font-bold uppercase tracking-[0.3em] font-display flex items-center gap-2">
                                <span className="w-4 h-px bg-primary"></span> Core Verticals
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    'Real Estate Services',
                                    'Cinema Production',
                                    'Legal Consulting',
                                    'Document Writing',
                                    'GST Compliance',
                                    'Rural Development'
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="/services"
                                            className="text-slate-400 hover:text-primary text-sm font-medium transition-all duration-300 flex items-center gap-0 hover:gap-2 group"
                                        >
                                            <ArrowRight className="w-0 h-3 group-hover:w-3 opacity-0 group-hover:opacity-100 transition-all text-primary" />
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Contact Info (Col Span 3) */}
                    <div className="lg:col-span-3 space-y-8 flex flex-col items-center md:items-start text-center md:text-left">
                        <h3 className="text-white text-xs font-bold uppercase tracking-[0.3em] font-display flex items-center gap-2">
                            <span className="w-4 h-px bg-primary"></span> Interaction
                        </h3>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest block">Main Headquarters</span>
                                <div className="flex items-start gap-4 text-slate-400">
                                    <MapPin className="w-5 h-5 text-primary shrink-0 transition-transform hover:scale-110" />
                                    <p className="text-sm leading-relaxed">
                                        NO.174, BHARATHIDASAN STREET,<br />
                                        AMBATTUR, CHENNAI - 600 058.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4">
                                <a href="tel:+917010919877" className="flex items-center gap-4 text-slate-400 hover:text-white transition-colors group">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary transition-all">
                                        <Phone className="w-4 h-4 text-primary" />
                                    </div>
                                    <span className="text-sm font-bold font-display">+91 70109 19877</span>
                                </a>

                                <a href="mailto:contact@rmkgroupofcompany.com" className="flex items-center gap-4 text-slate-400 hover:text-white transition-colors group">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary transition-all">
                                        <Mail className="w-4 h-4 text-primary" />
                                    </div>
                                    <span className="text-sm font-medium truncate">contact@rmkgroupofcompany.com</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col items-center gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                            Copyright © {new Date().getFullYear()} RMK Group of Company. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
