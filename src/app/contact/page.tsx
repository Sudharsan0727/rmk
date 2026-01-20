import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send, Globe, MessageSquare, Clock, ShieldCheck, Share2 } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white selection:bg-primary/30 selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2340&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900 to-white"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-primary font-bold tracking-[0.4em] mb-6 text-xs uppercase">Connect With Us</h2>
                    <h1 className="text-5xl lg:text-8xl font-black text-white mb-8 tracking-tighter">
                        Let's Start a <br /> <span className="text-primary italic">Dialogue.</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                        Whether you're looking for a strategic partner, a local representative, or have a general inquiry, our team is ready to assist you.
                    </p>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="py-24 lg:py-40 relative">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-24 items-start">

                        {/* Left: Contact Info & Details */}
                        <div className="space-y-16">
                            <div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-8">Interaction Points</h3>
                                <div className="grid gap-8">

                                    {/* Location */}
                                    <div className="flex gap-6 group">
                                        <div className="w-16 h-16 rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-2">Global Headquarters</h4>
                                            <p className="text-slate-500 font-light leading-relaxed">
                                                123 Business Park, Financial District, <br />Global City, GC 45001
                                            </p>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="flex gap-6 group">
                                        <div className="w-16 h-16 rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-2">Email Inquiry</h4>
                                            <p className="text-slate-500 font-light leading-relaxed mb-1">General: contact@rmkgroup.com</p>
                                            <p className="text-slate-500 font-light leading-relaxed">Media: press@rmkgroup.com</p>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex gap-6 group">
                                        <div className="w-16 h-16 rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-2">Direct Line</h4>
                                            <p className="text-slate-500 font-light leading-relaxed mb-1">Main: +1 (555) 123-4567</p>
                                            <p className="text-slate-500 font-light leading-relaxed">Support: +1 (555) 987-6543</p>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Business Hours */}
                            <div className="p-10 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden group">
                                <Clock className="absolute top-10 right-10 w-24 h-24 text-white/5 group-hover:rotate-12 transition-transform duration-700" />
                                <h4 className="text-2xl font-bold mb-6">Operational Hours</h4>
                                <div className="space-y-4 relative z-10">
                                    <div className="flex justify-between border-b border-white/10 pb-2">
                                        <span className="text-slate-400">Monday - Friday</span>
                                        <span className="font-bold">09:00 AM - 06:00 PM</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/10 pb-2">
                                        <span className="text-slate-400">Saturday</span>
                                        <span className="font-bold">10:00 AM - 02:00 PM</span>
                                    </div>
                                    <div className="flex justify-between text-primary font-bold">
                                        <span>Sunday</span>
                                        <span>Closed</span>
                                    </div>
                                </div>
                            </div>

                            {/* Trust Badge */}
                            <div className="flex items-center gap-6 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <p className="text-slate-600 text-sm font-light">
                                    Your data is secured with enterprise-grade encryption and will only be used to process your inquiry.
                                </p>
                            </div>
                        </div>

                        {/* Right: Contact Form */}
                        <div className="relative">
                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>

                            <div className="bg-white p-8 lg:p-16 rounded-[4rem] border border-slate-100 shadow-2xl relative z-10">
                                <h3 className="text-3xl font-bold text-slate-900 mb-10">Send a Message</h3>

                                <form className="space-y-8">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                                            <input type="text" placeholder="John Doe" className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-900" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                            <input type="email" placeholder="john@company.com" className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-900" />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Company</label>
                                            <input type="text" placeholder="Acme Corp" className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-900" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Inquiry Type</label>
                                            <select className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-900 appearance-none">
                                                <option>Partnership Inquiry</option>
                                                <option>Investment Opportunity</option>
                                                <option>Employment Hub</option>
                                                <option>General Support</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Your Narrative</label>
                                        <textarea rows={6} placeholder="Tell us about your requirements or vision..." className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-900 resize-none"></textarea>
                                    </div>

                                    <button className="w-full py-6 bg-primary text-white rounded-[2rem] font-black text-lg flex items-center justify-center gap-4 hover:bg-orange-600 hover:-translate-y-1 transition-all shadow-xl shadow-primary/20 group">
                                        Transmit Message
                                        <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </button>
                                </form>

                                <p className="text-center text-slate-400 text-sm mt-10">
                                    We typically respond to all high-priority inquiries within 24 operational hours.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Global Presence Section */}
            <section className="py-24 lg:py-40 bg-slate-50 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-24">
                        <h3 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6">Global Coordination</h3>
                        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
                            Our network spans across continents, ensuring RMK Excellence is delivered locally, wherever you are.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {[
                            { region: "North America", city: "Global City", details: "Primary Financial Hub" },
                            { region: "Middle East", city: "Dubai Hub", details: "Manpower & Security Center" },
                            { region: "Asia Pacific", city: "Singapore", details: "Trade & Logistics Support" }
                        ].map((base, i) => (
                            <div key={i} className="group p-10 bg-white rounded-[3rem] border border-slate-100 hover:shadow-2xl transition-all duration-700">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <h4 className="text-sm font-black text-primary uppercase tracking-widest mb-2">{base.region}</h4>
                                <p className="text-2xl font-bold text-slate-900 mb-2">{base.city}</p>
                                <p className="text-slate-500 font-light">{base.details}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Social Coordination */}
            <section className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-10">Digital Ecosystem</h3>
                    <div className="flex flex-wrap justify-center gap-6">
                        {['LinkedIn', 'Twitter', 'Instagram', 'Facebook'].map((social) => (
                            <a key={social} href="#" className="px-10 py-5 rounded-2xl bg-slate-50 border border-slate-100 text-slate-600 font-bold hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm">
                                {social}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
