import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Mail, Phone, MapPin, Send, Globe, MessageSquare, Shield, Zap, Heart, Target, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary/30 selection:text-white">
      <Navbar />
      <Hero />

      {/* About Overview Section */}
      <section id="about" className="relative py-20 lg:py-32 overflow-hidden">

        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Top Section: Content + Image */}
          <div className="grid lg:grid-cols-5 gap-12 mb-20 items-center">

            {/* Left Content - 3 columns */}
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="text-sm font-bold text-primary uppercase tracking-wider">Since 2005</span>
              </div>

              <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                About <span className="text-primary">RMK Group</span>
              </h2>

              <h3 className="text-2xl font-semibold text-secondary mb-6">
                A Trusted Partner Across Industries
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                A diverse business group delivering scalable solutions across manpower, finance, documentation, media, and global trade — built on trust, compliance, and long-term partnerships.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Our commitment to excellence has established us as a trusted name across multiple industries, serving businesses and individuals through reliable, growth-focused solutions.
              </p>

              <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-primary transition-colors shadow-lg">
                Let's Connect <span>→</span>
              </a>
            </div>

            {/* Right Image - 2 columns */}
            <div className="lg:col-span-2">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
                  alt=""
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-sm font-bold uppercase tracking-wider mb-2">Global Presence</p>
                  <p className="text-4xl font-bold">15+ Countries</p>
                </div>
              </div>
            </div>

          </div>



          {/* Stats Section */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🌍", value: "15+", label: "Global Markets" },
              { icon: "🏢", value: "5", label: "Business Sectors" },
              { icon: "🤝", value: "1000+", label: "Satisfied Clients" },
              { icon: "⭐", value: "20+", label: "Years of Excellence" }
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow border border-slate-100">
                <div className="text-4xl mb-4">{stat.icon}</div>
                <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Services />

      {/* Why RMK Works Section - Corporate Institution (Timeline Style) */}
      <section className="py-24 lg:py-40 bg-[#f8fafc] relative overflow-hidden">

        {/* Background Decorative Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        <div className="max-w-5xl mx-auto px-4 relative z-10">

          <div className="text-center mb-20">
            <h2 className="text-sm font-black text-primary uppercase tracking-[0.4em] mb-4">Corporate DNA</h2>
            <h3 className="text-4xl lg:text-7xl font-bold text-slate-900 mb-6">Why RMK Works</h3>
            <div className="w-16 h-1.5 bg-primary mx-auto mb-10"></div>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[20px] lg:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-slate-200 to-transparent -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-24">

              {/* Feature 1 */}
              <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
                <div className="md:w-[45%] text-left md:text-right order-2 md:order-1 mt-8 md:mt-0">
                  <h4 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">Built on Trust & Compliance</h4>
                  <p className="text-lg text-slate-600 leading-relaxed font-light">
                    Clear processes and registered operations. We prioritize regulatory compliance and
                    ethical business practices in everything we do, creating a secure environment for
                    stakeholders.
                  </p>
                </div>

                {/* Center Node */}
                <div className="absolute left-[20px] lg:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-4 border-primary shadow-xl z-20 flex items-center justify-center group-hover:bg-primary transition-all duration-500 hidden md:flex">
                  <div className="w-2 h-2 bg-primary rounded-full group-hover:bg-white"></div>
                </div>

                <div className="md:w-[45%] order-1 md:order-2 flex justify-start md:justify-start">
                  <div className="p-4 bg-white rounded-[2rem] shadow-sm border border-slate-100 group-hover:shadow-2xl transition-all duration-500">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary text-3xl font-bold">01</div>
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
                <div className="md:w-[45%] order-1 md:order-1 flex justify-start md:justify-end">
                  <div className="p-4 bg-white rounded-[2rem] shadow-sm border border-slate-100 group-hover:shadow-2xl transition-all duration-500">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-secondary text-3xl font-bold">02</div>
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-[20px] lg:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-4 border-secondary shadow-xl z-20 flex items-center justify-center group-hover:bg-secondary transition-all duration-500 hidden md:flex">
                  <div className="w-2 h-2 bg-secondary rounded-full group-hover:bg-white"></div>
                </div>

                <div className="md:w-[45%] text-left order-2 md:order-2 mt-8 md:mt-0">
                  <h4 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-secondary transition-colors">Multi-Industry Leadership</h4>
                  <p className="text-lg text-slate-600 leading-relaxed font-light">
                    Unified strength across businesses. Our diversified portfolio across finance, Real estate,
                    and security allows us to serve clients with deep domain knowledge and unparalleled synergy.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
                <div className="md:w-[45%] text-left md:text-right order-2 md:order-1 mt-8 md:mt-0">
                  <h4 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">Future Partnerships</h4>
                  <p className="text-lg text-slate-600 leading-relaxed font-light">
                    Growth-centric relationships over mere transactions. We focus on long-term scalability
                    and shared success, building a future where our partners thrive alongside us.
                  </p>
                </div>

                {/* Center Node */}
                <div className="absolute left-[20px] lg:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-4 border-primary shadow-xl z-20 flex items-center justify-center group-hover:bg-primary transition-all duration-500 hidden md:flex">
                  <div className="w-2 h-2 bg-primary rounded-full group-hover:bg-white"></div>
                </div>

                <div className="md:w-[45%] order-1 md:order-2 flex justify-start md:justify-start">
                  <div className="p-4 bg-white rounded-[2rem] shadow-sm border border-slate-100 group-hover:shadow-2xl transition-all duration-500">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary text-3xl font-bold">03</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Core Values */}
      <section className="py-24 lg:py-32 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2304&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-primary font-bold tracking-widest text-sm mb-4 uppercase">Our Foundation</h2>
            <h3 className="text-4xl lg:text-6xl font-bold text-white mb-6">Core Values That <br /> Define RMK</h3>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Unwavering Integrity",
                desc: "We adhere to the highest ethical standards, ensuring transparency and honesty in every interaction.",
                color: "from-blue-500 to-indigo-600"
              },
              {
                icon: Target,
                title: "Strategic Vision",
                desc: "Anticipating market shifts and creating proactive solutions that lead industries forward.",
                color: "from-orange-500 to-red-600"
              },
              {
                icon: Heart,
                title: "Human Centric",
                desc: "Empowering our workforce and communities, recognizing that people are our greatest asset.",
                color: "from-emerald-500 to-teal-600"
              },
              {
                icon: Zap,
                title: "Agile Innovation",
                desc: "Moving with speed and precision to adapt to new challenges and technological advancements.",
                color: "from-purple-500 to-pink-600"
              }
            ].map((value, i) => (
              <div key={i} className="group p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                  <value.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{value.title}</h4>
                <p className="text-slate-400 leading-relaxed font-light">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Awards & Recognition */}
      <section id="awards" className="py-24 lg:py-40 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-secondary font-bold tracking-[0.4em] mb-4 text-xs uppercase">Global Recognition</h2>
            <h3 className="text-4xl lg:text-7xl font-bold text-slate-900 mb-6">Awards & Honors</h3>
            <div className="w-16 h-1.5 bg-secondary mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                year: "2024",
                title: "Most Diverse Group",
                org: "Global Business Awards",
                desc: "Recognized for excellence in managing multi-industry operations with unified strength.",
                icon: "🏆"
              },
              {
                year: "2023",
                title: "Excellence in Compliance",
                org: "International Regulatory Forum",
                desc: "Awarded for maintaining 100% regulatory standards across all global subsidiaries.",
                icon: "🏅"
              },
              {
                year: "2022",
                title: "Visionary Leadership",
                org: "Industry Leaders Summit",
                desc: "Presented to RMK Group for pioneering AI-integrated workforce solutions.",
                icon: "⭐"
              }
            ].map((award, i) => (
              <div key={i} className="group relative p-10 rounded-[3rem] bg-slate-50 border border-slate-100 hover:bg-slate-900 hover:text-white transition-all duration-700">
                <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500">{award.icon}</div>
                <p className="text-secondary font-black text-sm tracking-[0.2em] mb-2">{award.year}</p>
                <h4 className="text-2xl font-bold mb-4 group-hover:text-secondary transition-colors">{award.title}</h4>
                <p className="text-slate-500 font-light group-hover:text-slate-400 mb-6">{award.org}</p>
                <p className="text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  {award.desc}
                </p>
                <div className="absolute top-10 right-10 w-24 h-24 bg-secondary/5 rounded-full blur-2xl group-hover:bg-secondary/20 transition-all"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: News & Insights */}
      <section id="news" className="py-24 lg:py-40 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-primary font-bold tracking-widest text-sm mb-4 uppercase text-left">RMK Insights</h2>
              <h3 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-0 leading-tight">Latest from the Group</h3>
            </div>
            <a href="#" className="font-bold text-primary hover:text-orange-600 transition-colors flex items-center gap-2 group mb-2">
              View All News <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                date: "Oct 24, 2025",
                category: "Expansion",
                title: "RMK Group Launches New Middle East Financial Hub",
                desc: "Our latest expansion into the UAE market marks a significant milestone in our global financial services strategy.",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2340&auto=format&fit=crop"
              },
              {
                date: "Sep 15, 2025",
                category: "Technology",
                title: "Implementing AI in Workforce Management Solutions",
                desc: "How we are leveraging artificial intelligence to streamline security operations and manpower efficiency for our clients.",
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2340&auto=format&fit=crop"
              },
              {
                date: "Aug 02, 2025",
                category: "Awards",
                title: "Voted Most Trusted Diverse Group of the Year",
                desc: "Recognizing our commitment to transparency, ethical business practices, and multi-industry excellence.",
                image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=2340&auto=format&fit=crop"
              }
            ].map((post, i) => (
              <div key={i} className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <Image src={post.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase text-primary tracking-widest">
                    {post.category}
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-slate-400 text-xs font-medium mb-3 uppercase tracking-widest">{post.date}</p>
                  <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h4>
                  <p className="text-slate-500 font-light leading-relaxed text-sm mb-6 line-clamp-2">
                    {post.desc}
                  </p>
                  <button className="text-slate-900 font-bold text-sm flex items-center gap-2 group/btn">
                    Read Article <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Contact & Global Inquiry */}
      <section id="contact" className="py-24 lg:py-40 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="grid lg:grid-cols-2 gap-20 items-start">

            {/* Left Content: Contact Info */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <MessageSquare className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-primary uppercase tracking-wider">Contact Us</span>
              </div>

              <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight">
                Let's Build the <br /> <span className="text-primary italic">Next</span> Big Thing.
              </h2>

              <p className="text-xl text-slate-500 font-light leading-relaxed mb-12 max-w-lg">
                Whether you have a specific inquiry or just want to explore partnership opportunities, our global team is ready to connect.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Global Headquarters</h4>
                    <p className="text-slate-500 leading-relaxed">123 Business Park, Financial District, <br />Global City, GC 45001</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Direct Line</h4>
                    <p className="text-slate-500 leading-relaxed font-semibold text-lg">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Email Inquiry</h4>
                    <p className="text-slate-500 leading-relaxed font-semibold text-lg hover:text-primary transition-colors">contact@rmkgroup.com</p>
                  </div>
                </div>
              </div>

              {/* Visual Global Presence Card */}
              <div className="mt-16 p-8 bg-[#0F172A] rounded-[2.5rem] text-white relative overflow-hidden group">
                <Globe className="absolute -right-10 -bottom-10 w-40 h-40 text-white/5 group-hover:rotate-12 transition-transform duration-1000" />
                <div className="relative z-10">
                  <h5 className="text-2xl font-bold mb-2">15+ Countries</h5>
                  <p className="text-slate-400 text-sm">Strategic presence across Europe, Middle East, and Asia.</p>
                  <div className="mt-6 flex -space-x-3">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0F172A] bg-slate-700"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="bg-slate-50 p-8 lg:p-12 rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Inquiry Type</label>
                  <select className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all">
                    <option>Partnership Inquiry</option>
                    <option>Investment Opportunity</option>
                    <option>Service Request</option>
                    <option>General Feedback</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Your Message</label>
                  <textarea rows={6} placeholder="Tell us about your project or inquiry..." className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"></textarea>
                </div>

                <button className="w-full py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-200/50 group">
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
              <p className="text-center text-slate-400 text-sm mt-8">
                We typically respond within 24 hours.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-orange-500 to-orange-600"></div>
            <div className="relative z-10 py-16 px-8 text-center text-white">
              <h4 className="text-3xl font-bold mb-4">Ready to Build the Future Together?</h4>
              <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
                Partner with RMK Group for innovative solutions that drive growth and create lasting value
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-slate-100 transition-colors shadow-xl">
                Schedule a Consultation <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
