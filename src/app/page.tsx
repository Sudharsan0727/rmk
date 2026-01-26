import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import StatCounter from "@/components/StatCounter";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, Globe, MessageSquare, Shield, Zap, Heart, Target, ArrowRight, ArrowUpRight, TrendingUp, Award, Building2, Users, CheckCircle, PieChart, BarChart, Scale, Calendar, Trophy, Sprout, Film, Check, Globe2, FileText, Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import AnimatedButton from "@/components/AnimatedButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-white relative selection:bg-primary/30 selection:text-white">
      <Navbar />
      <Hero />


      {/* SECTION: About Us - Global Impact Mural (Project Driven) */}
      <section id="about" className="py-16 lg:py-32 bg-white relative overflow-hidden">
        {/* Decorative Watermark */}
        <div className="absolute top-10 right-10 opacity-[0.03] select-none pointer-events-none animate-slow-zoom hidden lg:block">
          <h2 className="text-[15rem] font-black font-display rotate-12">ESTD 2009</h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* Left: Full-Scale Corporate Visual */}
            <Reveal animation="fade-in-left">
              <div className="relative w-full aspect-square sm:aspect-video lg:aspect-square rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden shadow-2xl border-[6px] lg:border-[8px] border-white">
                <Image
                  src="/Land_promotors.png"
                  alt="RMK Group Land Promotors"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent"></div>
              </div>
            </Reveal>

            {/* Right: The Narrative & Alliances */}
            <div className="space-y-10 lg:pl-5">
              <Reveal delay={200}>
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#fff4f0] border border-primary/10">
                    <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">About Us</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
                    A Legacy of <span className="text-primary italic font-semibold">Trust.</span>
                  </h2>
                  <div className="text-base md:text-lg text-slate-600 font-normal leading-relaxed font-sans max-w-2xl space-y-6">
                    <p>
                      <span className="text-slate-900 font-semibold">RMK Group of Company</span> is a multi-service organization committed to empowering communities, supporting creative talent, and delivering reliable professional services. With a strong presence across <span className="text-slate-900 font-bold">real estate, cinema production, legal consulting, documentation, and GST filing,</span> we operate with a vision to create sustainable growth for individuals, businesses, and society.
                    </p>
                    <p>
                      Beyond commercial services, RMK Group actively works through its associated NGOs - <span className="text-primary font-bold">Rural Development Organization (RDO)</span> and <span className="text-primary font-bold">Film Development Organization (FILMDO)</span> - to drive social impact, cultural development, and grassroots empowerment. Our initiatives span rural development programs, organic farming awareness, legal aid camps, sports events, cultural celebrations, and film-based platforms that recognize emerging talent.
                    </p>
                  </div>
                </div>
              </Reveal>


              <Reveal delay={500}>
                <div className="pt-1">
                  <AnimatedButton href="/about" className="px-8 py-4 rounded-2xl">
                    Explore Full Profile <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </AnimatedButton>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      <Services />
      <StatCounter />

      {/* SECTION: Why Choose Us - Strategic Split Narrative */}
      <section className="relative bg-white overflow-hidden">
        <div className="flex flex-col lg:flex-row min-h-[90vh]">

          {/* Left: The Power Brand Panel */}
          <div className="w-full lg:w-[45%] bg-slate-950 p-8 sm:p-12 lg:p-24 flex flex-col justify-center relative overflow-hidden">
            <Reveal animation="fade-in-left">
              {/* Background Texture Card */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

              <div className="relative z-10 space-y-10">
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10">
                  <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-white/80 font-display">Why RMK Group</span>
                </div>

                <h2 className="text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
                  Engineering <br />
                  <span className="text-primary italic font-semibold">Stability</span> <br />
                  Since 2009.
                </h2>

                <p className="text-lg text-slate-400 font-normal leading-relaxed max-w-md">
                  We bridge the gap between complex challenges and sustainable solutions across real estate, cinema, and recruitment.
                </p>

              </div>
            </Reveal>

            {/* Oversized Background Watermark */}
            <div className="absolute -bottom-20 -left-10 text-[20rem] font-black text-white/4 font-display select-none">RMK</div>
          </div>

          {/* Right: The Structural Card Grid */}
          <div className="w-full lg:w-[55%] bg-slate-50 p-8 sm:p-12 lg:p-24 flex flex-col justify-center relative">
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              {[
                { icon: Shield, title: "Total Integrity", desc: "100% legal compliance and professional transparency in every sector." },
                { icon: Zap, title: "Rapid Scale", desc: "Fast-track operations designed for immediate market impact and growth." },
                { icon: Target, title: "Precision Focus", desc: "Data-driven recruitment and urban development strategies." },
                { icon: Award, title: "Award Winning", desc: "Recognized excellence in cinema production and social welfare." }
              ].map((item, i) => (
                <Reveal key={i} delay={i * 100 + 300}>
                  <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 group hover:-translate-y-2 h-full">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight font-display">{item.title}</h4>
                    <p className="text-sm text-slate-500 font-normal leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Branding Floating Disc */}
            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 hidden xl:block z-20">
              <div className="w-32 h-32 bg-primary rounded-full shadow-2xl flex items-center justify-center p-2 border-8 border-white group hover:scale-110 transition-transform">
                <div className="w-full h-full rounded-full border border-dashed border-white/30 flex items-center justify-center animate-spin-slow">
                  <span className="text-[8px] font-bold text-white uppercase text-center leading-tight tracking-[0.2em]">RMK GROUP<br />EST 2009</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* SECTION: Strategic Alliances - Corporate Alliance Mural */}
      <section className="py-24 lg:py-48 bg-white relative overflow-hidden">
        {/* Decorative Background: Section Title Watermark */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 select-none pointer-events-none opacity-[0.02]">
          <h2 className="text-[25rem] font-black font-display leading-none text-slate-900 uppercase">Alliance</h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-12">
            <div className="max-w-3xl space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#fff4f0] border border-primary/10">
                  <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Global Partnerships</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
                  A Legacy of <br />
                  <span className="text-primary italic font-semibold">Purposeful Collaboration.</span>
                </h2>
              </Reveal>
            </div>

            {/* Impact Icons to fill the space */}
            <div className="flex gap-8 pb-4">
              {[
                { icon: Sprout, label: "Rural" },
                { icon: Film, label: "Cinema" },
                { icon: Heart, label: "Social" }
              ].map((item, i) => (
                <Reveal key={i} delay={200 + (i * 100)}>
                  <div className="flex flex-col items-center gap-3 group/icon cursor-default">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary shadow-sm group-hover/icon:bg-primary group-hover/icon:text-white transition-all">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover/icon:text-primary transition-colors">{item.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-32">
            {/* PILLAR: RDO (Rural Development) */}
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32 group">
              <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
                <Reveal animation="fade-in-right">
                  <div className="absolute -top-20 -left-10 text-[18rem] font-black text-slate-100 font-display select-none -z-10 group-hover:text-primary/5 transition-colors">01</div>
                  <div className="space-y-8">
                    <div className="inline-block px-4 py-1.5 rounded-lg bg-primary text-white text-[10px] font-bold uppercase tracking-[0.4em]">Social Backbone</div>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight">Rural Development <br /> <span className="text-primary italic font-semibold">Organization.</span></h3>
                    <p className="text-base md:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
                      Since 2009, RDO has been the cornerstone of our community impact. We've empowered <span className="font-bold text-slate-900">2,000+ farmers</span> by providing specialized seeds, organic farming workshops, and critical irrigation machinery.
                    </p>
                    {/* Structural Performance Tags */}
                    <div className="grid grid-cols-2 gap-8 pt-10 border-t border-slate-100">
                      <div className="relative pl-6 space-y-2 group/meta">
                        <div className="absolute left-0 top-1 bottom-1 w-1 bg-primary rounded-full group-hover:w-1.5 transition-all"></div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Key Milestone</h4>
                        <p className="text-sm font-bold text-slate-900 leading-tight">Organic Farming Awareness <br /> since 2016.</p>
                      </div>
                      <div className="relative pl-6 space-y-2 group/meta">
                        <div className="absolute left-0 top-1 bottom-1 w-1 bg-primary rounded-full group-hover:w-1.5 transition-all"></div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Reach Scope</h4>
                        <p className="text-sm font-bold text-slate-900 leading-tight">20+ Village Assemblages <br /> Yearly.</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
              <div className="w-full lg:w-1/2 order-1 lg:order-2">
                <Reveal animation="scale-in" delay={200}>
                  <div className="relative aspect-video lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white group-hover:-translate-y-2 transition-transform duration-700">
                    <Image
                      src="/rural-development-ai-v2.png"
                      alt="RDO Agriculture Impact"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent"></div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* PILLAR: FILMDO (Film Development) */}
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32 group">
              <div className="w-full lg:w-1/2">
                <Reveal animation="scale-in">
                  <div className="relative aspect-video lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white group-hover:-translate-y-2 transition-transform duration-700">
                    <Image
                      src="/film-development-blue.png"
                      alt="FILMDO Cinema Impact"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 via-transparent to-transparent"></div>
                  </div>
                </Reveal>
              </div>
              <div className="w-full lg:w-1/2 relative">
                <Reveal animation="fade-in-left" delay={200}>
                  <div className="absolute -top-20 -right-10 text-[18rem] font-black text-slate-100 font-display select-none -z-10 group-hover:text-secondary/5 transition-colors">02</div>
                  <div className="space-y-8">
                    <div className="inline-block px-4 py-1.5 rounded-lg bg-secondary text-white text-[10px] font-bold uppercase tracking-[0.4em]">Creative Hub</div>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight">Film Development <br /> <span className="text-secondary italic font-semibold">Association.</span></h3>
                    <p className="text-base md:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
                      FILMDO is a global catalyst for creative excellence. We provide a platform for <span className="font-bold text-slate-900">100+ filmmakers</span> each year through our international short film awards and production workshops.
                    </p>
                    {/* Structural Performance Tags */}
                    <div className="grid grid-cols-2 gap-8 pt-10 border-t border-slate-100">
                      <div className="relative pl-6 space-y-2 group/meta">
                        <div className="absolute left-0 top-1 bottom-1 w-1 bg-secondary rounded-full group-hover:w-1.5 transition-all"></div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Global Platform</h4>
                        <p className="text-sm font-bold text-slate-900 leading-tight">Short Film Awards <br /> since 2019.</p>
                      </div>
                      <div className="relative pl-6 space-y-2 group/meta">
                        <div className="absolute left-0 top-1 bottom-1 w-1 bg-secondary rounded-full group-hover:w-1.5 transition-all"></div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Core Goal</h4>
                        <p className="text-sm font-bold text-slate-900 leading-tight">Cinematic Empowerment <br /> Workshops.</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Strategic Business Units - Executive Mosaic Dark */}
      {/* SECTION: Strategic Business Units - Editorial Swiss Grid (Light Edition) */}
      <section className="py-16 lg:py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Section Header styled after About Us */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
            <Reveal>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#fff4f0] border border-primary/10">
                  <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Industrial Power</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-slate-900 leading-tight tracking-tight">
                  Our Diverse <span className="text-primary italic font-semibold">Services.</span>
                </h2>
                <p className="text-base md:text-lg text-slate-600 font-normal leading-relaxed font-sans max-w-2xl mb-2">
                  As highlighted in our profile, RMK Group of Company is committed to bridging the gap between potential and opportunity across multiple industries and social initiatives.
                </p>
              </div>
            </Reveal>

            {/* Decorative Global Icon */}
            <div className="hidden lg:block pb-10">
              <Reveal delay={200}>
                <div className="relative w-40 h-40">
                  <div className="absolute inset-0 rounded-full border border-dashed border-slate-200 animate-[spin_10s_linear_infinite]"></div>
                  <div className="absolute inset-4 rounded-full border border-slate-100 animate-[spin_15s_linear_infinite_reverse]"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Globe2 className="w-16 h-16 text-primary/20" />
                  </div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1.5 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1.5 w-2 h-2 bg-slate-400 rounded-full"></div>
                  <div className="absolute left-0 top-1/2 -translate-x-1.5 -translate-y-1/2 w-2 h-2 bg-slate-300 rounded-full"></div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* CREATIVE DESIGN: The Sliding Industrial Accordion */}
          <div className="flex flex-col lg:flex-row h-auto lg:h-[700px] gap-4 overflow-visible">
            {[
              { unit: "Real Estate Services", role: "Property Buying & Consulting", desc: "Assisting clients with trusted solutions, ensuring transparency, legal clarity, and smooth transactions.", img: "/real-estate-tower-ai.png", icon: Building2 },
              { unit: "Cinema Production", role: "Film & Talent Development", desc: "Supporting cinema and short film production, talent development, and event execution.", img: "/cinema-production-ai.png", icon: Film },
              { unit: "Legal Consulting", role: "Compliance & Advisory", desc: "Guidance on legal documentation, compliance, and advisory needs for businesses.", img: "/RMK_Legel.png", icon: Scale },
              { unit: "Document Writing", role: "Verified Processing", desc: "Professional document drafting, verification, and timely execution of legal documents.", img: "/hero-corporate-v3.png", icon: FileText },
              { unit: "GST Filing", role: "Tax Compliance", desc: "Assisting businesses with GST registration, filing, returns, and statutory requirements.", img: "/Services/Financial Investment & Growth.png", icon: PieChart },
              { unit: "Social Development", role: "RDO & Community Support", desc: "Rural development, organic farming awareness, and social empowerment initiatives.", img: "/rural-development-ai-v2.png", icon: Users }
            ].map((item, i) => (
              <div
                key={i}
                className="group relative flex-[1] hover:flex-[4] transition-all duration-700 ease-[cubic-bezier(0.2,1,0.2,1)] min-h-[450px] lg:min-h-full rounded-[3rem] overflow-hidden bg-slate-900 cursor-pointer shadow-lg hover:shadow-2xl opacity-0 animate-[fadeInUp_0.8s_forwards]"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Visual Foundation */}
                <Image
                  src={`${item.img}?q=80&w=2340&auto=format&fit=crop`}
                  alt={item.unit}
                  fill
                  className="object-cover opacity-60 group-hover:opacity-30 group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                {/* Vertical Label (Desktop Only) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none lg:opacity-100 group-hover:opacity-0 transition-opacity duration-300 hidden lg:flex">
                  <span className="text-xs font-black uppercase tracking-[0.8em] text-white/30 rotate-[-90deg] whitespace-nowrap">
                    Division {i + 1}
                  </span>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-10 lg:p-14 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white group-hover:bg-primary group-hover:border-primary transition-all duration-500 shadow-2xl">
                      <item.icon size={28} />
                    </div>
                    <span className="text-[8rem] font-black text-white/5 leading-none select-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">0{i + 1}</span>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary block opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        {item.role}
                      </span>
                      <h3 className="text-3xl font-bold text-white tracking-tight transform-none lg:rotate-[-90deg] lg:group-hover:rotate-0 origin-left transition-all duration-700 delay-75 whitespace-nowrap">
                        {item.unit}
                      </h3>
                    </div>

                    <div className="overflow-hidden max-h-0 group-hover:max-h-60 transition-all duration-700 delay-150">
                      <p className="text-slate-300 text-lg font-light leading-relaxed max-w-[320px]">
                        {item.desc}
                      </p>
                      <div className="pt-8">
                        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:bg-primary group-hover:border-primary transition-all duration-500 scale-0 group-hover:scale-100 delay-300">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>


        </div>
      </section>

      {/* SECTION: Featured Project - Paruthikkottai (Cinematic Focus) */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* The Viewfinder (Video) */}
            <div className="w-full lg:w-2/3 relative group">
              {/* Camera Interface Overlay Container */}
              <div className="absolute -inset-4 md:-inset-8 border border-zinc-800 rounded-lg pointer-events-none flex flex-col justify-between p-4 z-20">
                {/* Top Info Bar */}
                <div className="flex justify-between items-center text-[10px] font-mono text-white/50 uppercase tracking-widest">
                  <div className="flex items-center gap-2 text-red-500 font-bold">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> REC
                  </div>
                  <div className="hidden md:flex gap-6">
                    <span>ISO 800</span>
                    <span>WB 5600K</span>
                    <span>Shutter 180</span>
                  </div>
                  <div className="text-white">BAT 84%</div>
                </div>

                {/* Center Crosshair */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-30">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white"></div>
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-px w-full bg-white"></div>
                </div>

                {/* Bottom Info Bar */}
                <div className="flex justify-between items-center text-[10px] font-mono text-white/50 uppercase tracking-widest">
                  <span>A001_C024_RAW</span>
                  <span>24 FPS</span>
                </div>

                {/* Corner Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/50"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/50"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/50"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/50"></div>
              </div>

              {/* The Video Itself */}
              <div className="aspect-video bg-zinc-900 overflow-hidden relative shadow-2xl shadow-black/50 rounded-sm">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/_Aei0Hh0GBs?si=krUi1Sos13wOm1g7&autoplay=1&mute=1&controls=1&rel=0"
                  title="Paruthikkottai Teaser"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                ></iframe>
              </div>

              {/* Lens Flares / Ambient Effects */}
              <div className="absolute -left-20 -top-20 w-64 h-64 bg-amber-500/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen"></div>
            </div>

            {/* The Script (Content) */}
            <div className="w-full lg:w-1/3">
              <div className="border-l-2 border-primary pl-6 lg:pl-8 py-2">
                <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-3 block">From the Director's Monitor</span>
                <h2 className="text-4xl md:text-6xl font-display text-white mb-2 font-black tracking-tighter">
                  PARUTHI<br />KKOTTAI
                </h2>
                <span className="inline-block px-2 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-mono uppercase mb-6 rounded">
                  Scene 42 • Take 3
                </span>

                <p className="text-zinc-400 text-xs leading-relaxed mb-8 font-mono">
                  // LOGLINE: "Between the debt and the harvest, a village finds its voice."<br /><br />
                  An uncompromising look at the agrarian reality. Shot on location in Tirunelveli using natural light and local talent.
                </p>

                <div className="space-y-4 font-mono text-[10px] uppercase tracking-widest">
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span className="text-zinc-500">DIR</span>
                    <span className="text-white">V. Mari Pandiar</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span className="text-zinc-500">PROD</span>
                    <span className="text-white">RMK Group</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span className="text-zinc-500">STATUS</span>
                    <span className="text-primary font-bold">Post-Production</span>
                  </div>
                </div>

                <button className="mt-8 w-full py-4 border border-zinc-800 hover:border-primary text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-primary/10 transition-all flex justify-center items-center gap-3 group">
                  <Play size={14} className="fill-current group-hover:scale-110 transition-transform" /> Trailer coming soon
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: Gallery Showcase */}
      <section className="py-24 lg:py-40 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">

          {/* Section Header */}
          <Reveal>
            <div className="text-center mb-16 space-y-6">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white border border-slate-200 mx-auto">
                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-primary stroke-[4]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-primary font-display">Visual Journey</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-950 leading-tight tracking-tight font-display">
                Moments of <br />
                <span className="text-primary italic font-semibold">Excellence.</span>
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto font-normal leading-relaxed">
                Explore our journey through impactful projects, community initiatives, and industrial achievements.
              </p>
            </div>
          </Reveal>

          {/* Masonry Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Image 1 - Samatthuva Pongal */}
            <Reveal delay={100}>
              <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden group cursor-pointer">
                <Image
                  src="/Samathuva pongal/HG8A7293.JPG"
                  alt="Samatthuva Pongal Celebration"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80 block mb-2">Rural Development Organization</span>
                  <h4 className="text-xl font-bold font-display">Samatthuva Pongal</h4>
                </div>
              </div>
            </Reveal>

            {/* Image 2 - Pallavaram Pongal */}
            <Reveal delay={150}>
              <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden group cursor-pointer">
                <Image
                  src="/pallavaram-pongal-cooking.jpg"
                  alt="Pallavaram Pongal celebration"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80 block mb-2">Rural Development Organization</span>
                  <h4 className="text-xl font-bold font-display">Pallavaram Pongal celebration</h4>
                </div>
              </div>
            </Reveal>


            {/* Image 3 - Parutthikottai */}
            <Reveal delay={200}>
              <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden group cursor-pointer">
                <Image
                  src="/parutthikottai-production.jpg"
                  alt="Parutthikottai Film Production"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80 block mb-2">Film Development Association</span>
                  <h4 className="text-xl font-bold font-display">Parutthikottai</h4>
                </div>
              </div>
            </Reveal>


            {/* Image 4 - Parutthikottai Audio Launch */}
            <Reveal delay={400}>
              <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden group cursor-pointer">
                <Image
                  src="/parutthikottai-audio-launch.jpg"
                  alt="Parutthikottai Isai veliyittu Vilzha"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80 block mb-2">Film Development Association</span>
                  <h4 className="text-xl font-bold font-display">Parutthikottai Isai veliyittu Vilzha</h4>
                </div>
              </div>
            </Reveal>

            {/* Image 5 - Senthi Mallar */}
            <Reveal delay={500}>
              <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden group cursor-pointer">
                <Image
                  src="/senthi-mallar.jpg"
                  alt="Senthi Mallar Event"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80 block mb-2">Rural Development Organization</span>
                  <h4 className="text-xl font-bold font-display">Senthi Mallar</h4>
                </div>
              </div>
            </Reveal>

            {/* Image 6 - Perur Kovil */}
            <Reveal delay={600}>
              <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden group cursor-pointer">
                <Image
                  src="/perur-kovil-team.jpg"
                  alt="Perur Kovil"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80 block mb-2">Rural Development Organization</span>
                  <h4 className="text-xl font-bold font-display">Perur Kovil</h4>
                </div>
              </div>
            </Reveal>

          </div>

          {/* View All CTA */}
          <Reveal delay={700}>
            <div className="text-center mt-16 flex justify-center">
              <AnimatedButton href="/gallery" className="px-8 py-4 rounded-2xl font-display">
                View Full Gallery <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </AnimatedButton>
            </div>
          </Reveal>

        </div>
      </section>

      <section id="alliances" className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal delay={300}>
            <div className="p-8 sm:p-12 lg:p-20 bg-slate-950 rounded-[2.5rem] lg:rounded-[3rem] shadow-3xl flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
              <div className="relative z-10 space-y-6 text-center lg:text-left">
                <h4 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
                  Ready to architect <br />
                  your <span className="text-primary italic">Global Presence?</span>
                </h4>
                <p className="text-slate-400 max-w-lg font-medium">Explore partnership opportunities across our diverse industrial ecosystem and leverage 25+ years of operational excellence.</p>
              </div>
              <a
                href="/contact#contact-form"
                className="px-10 py-4.5 rounded-2xl text-lg uppercase tracking-tight group relative overflow-hidden font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 shadow-lg bg-white text-primary shadow-slate-200/50 hover:bg-slate-50"
              >
                Connect Now <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Section Restoration */}


      <Footer />
    </main>
  );
}
