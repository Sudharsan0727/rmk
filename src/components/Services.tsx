import { Building2, Film, Scale, FileText, PieChart, Users, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";

const services = [
    {
        title: "Real Estate Services",
        desc: "We offer trusted real estate solutions, assisting clients with property buying, selling, and consulting, ensuring transparency, legal clarity, and smooth transactions.",
        icon: Building2,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    },
    {
        title: "Cinema Production",
        desc: "Through our film initiatives and FILMDO association, we support cinema and short film production, talent development, event execution, and platforms that promote emerging creative professionals.",
        icon: Film,
        color: "text-rose-500",
        bg: "bg-rose-500/10",
        border: "border-rose-500/20"
    },
    {
        title: "Legal Consulting",
        desc: "Our legal consulting services provide reliable guidance on legal documentation, compliance, and advisory needs, helping individuals and businesses navigate legal processes with confidence.",
        icon: Scale,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10",
        border: "border-indigo-500/20"
    },
    {
        title: "Document Writing & Verification",
        desc: "We specialize in professional document drafting, verification, and processing services, ensuring accuracy, compliance, and timely execution across personal and business requirements.",
        icon: FileText,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20"
    },
    {
        title: "GST Filing & Compliance",
        desc: "We assist businesses with GST registration, filing, returns, and compliance support, helping them meet statutory requirements efficiently and without complexity.",
        icon: PieChart,
        color: "text-amber-500",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20"
    },
    {
        title: "Rural & Social Development Initiatives",
        desc: "Through RDO, we actively engage in rural development programs, organic farming awareness, legal aid camps, community events, and social empowerment initiatives aimed at sustainable growth.",
        icon: Users,
        color: "text-primary",
        bg: "bg-primary/10",
        border: "border-primary/20"
    }
];

export default function Services() {
    return (
        <section id="services" className="py-20 lg:py-32 relative bg-slate-50">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="text-center mb-16 md:mb-20">
                    <Reveal>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full mb-6 border border-primary/10">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-primary">Strategic Portfolio</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 font-display tracking-tight leading-tight">Our Diverse Services</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-base lg:text-lg font-normal leading-relaxed opacity-80">
                            RMK Group manages a multidisciplinary portfolio built on professional governance and strategic excellence.
                        </p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
                    {services.map((item, i) => (
                        <Reveal key={i} delay={i * 100}>
                            <div
                                className={`group p-8 lg:p-10 rounded-3xl border-2 ${item.border} bg-white hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-2 transition-all duration-500 h-full flex flex-col items-start`}
                            >
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${item.bg} ${item.color} group-hover:scale-110 transition-transform duration-500`}>
                                    <item.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors duration-300">
                                    {item.title}
                                </h3>
                                <p className="text-slate-500 leading-relaxed text-sm md:text-base font-normal opacity-70">
                                    {item.desc}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
