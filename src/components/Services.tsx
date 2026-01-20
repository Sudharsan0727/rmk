import { ShieldCheck, TrendingUp, Building2, Globe2, Briefcase, FileText } from "lucide-react";

const ventures = [
    {
        title: "Workforce & Security",
        desc: "Premier security solutions and manpower management ensuring safety and operational efficiency.",
        icon: ShieldCheck,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    },
    {
        title: "Financial Services",
        desc: "Micro-finance and investment strategies empowering local businesses and communities.",
        icon: TrendingUp,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20"
    },
    {
        title: "Real Estate",
        desc: "Developing sustainable infrastructure and premium commercial spaces across the region.",
        icon: Building2,
        color: "text-amber-500",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20"
    },
    {
        title: "Global Trade",
        desc: "Import/Export operations bridging markets with high-quality commodities and goods.",
        icon: Globe2,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10",
        border: "border-indigo-500/20"
    },
    {
        title: "Consultancy & Docs",
        desc: "Streamlined documentation and business consultancy for seamless corporate operations.",
        icon: FileText,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20"
    },
    {
        title: "Marketing & Media",
        desc: "Digital presence, branding, and production services for modern enterprises.",
        icon: Briefcase,
        color: "text-rose-500",
        bg: "bg-rose-500/10",
        border: "border-rose-500/20"
    }
];

export default function Services() {
    return (
        <section id="ventures" className="py-24 relative bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Our Ventures</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        A diverse portfolio of strategic businesses structured for scale and sustainability.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ventures.map((item, i) => (
                        <div
                            key={i}
                            className="group p-8 rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-sm hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${item.bg} ${item.color}`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
