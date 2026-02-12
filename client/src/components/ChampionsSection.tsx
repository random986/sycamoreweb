import { cn } from "@/lib/utils";
import { Award } from "lucide-react";

interface Champion {
    name: string;
    achievement: string;
}

const champions: Champion[] = [
    {
        name: "WANJIRU KAMAU",
        achievement: "Best Student in Corporate Governance (DCG), December 2025 sitting."
    },
    {
        name: "OTIENO OCHIENG",
        achievement: "Best Student in Certified Public Accountants (CPA), August 2025 sitting."
    },
    {
        name: "NJERI MWANGI",
        achievement: "Best Student in Certified Credit Professionals (CCP), December 2025 sitting."
    },
    {
        name: "KIPCHOGE RUTO",
        achievement: "Best Student in Certified Investment and Financial Analysts (CIFA), December 2025 sitting."
    },
    {
        name: "AKINYI ADHIAMBO",
        achievement: "Best Student in Certified Human Resource Professionals (CHRP), August 2025 sitting."
    },
    {
        name: "MUTUA KIOKO",
        achievement: "Best Student in Certified Forensic Fraud Examiner (CFFE), December 2025 sitting."
    },
    {
        name: "WAMBUI GITHINJI",
        achievement: "Best Student in Chartered Institute for Securities (CISI), April 2025 sitting."
    },
    {
        name: "OMONDI OTIENO",
        achievement: "Best Student in Certified Secretaries (CS), August 2025 sitting."
    },
    {
        name: "CHEBET KIPRONO",
        achievement: "Best Student in Diploma in Supply Chain Management (APS-K), December 2025 sitting."
    }
];

export function ChampionsSection() {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container-pro">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Header Part */}
                    <div className="lg:w-1/3 flex flex-col items-center text-center lg:items-start lg:text-left gap-6 animate-in fade-in slide-in-from-left duration-700">
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            {/* Award Badge Mockup Style */}
                            <div className="absolute inset-0 bg-[#E0F3EE] rounded-full animate-ping opacity-20" />
                            <div className="relative w-40 h-40 bg-[#E0F3EE] rounded-full flex items-center justify-center border-4 border-[#05553F]/10">
                                <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
                                    <div className="w-24 h-24 rounded-full border-2 border-dashed border-white/50 flex items-center justify-center">
                                        <Award className="w-16 h-16 text-white" />
                                    </div>
                                </div>
                                {/* Ribbons */}
                                <div
                                    className="absolute -bottom-4 left-1/4 w-8 h-12 bg-[#05553F] transform -rotate-12"
                                    style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%)" }}
                                />
                                <div
                                    className="absolute -bottom-4 right-1/4 w-8 h-12 bg-[#05553F] transform rotate-12"
                                    style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%)" }}
                                />
                            </div>
                        </div>

                        <h2 className="text-3xl font-semibold leading-tight text-[#05553F] uppercase tracking-tight max-w-sm">
                            Congratulations to our 2025 Champions!
                        </h2>
                    </div>

                    {/* Champions Grid */}
                    <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-right duration-1000">
                        {champions.map((champion, idx) => (
                            <div
                                key={idx}
                                className="p-6 bg-[#E0F3EE] border border-[#d1e9e2] rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group"
                            >
                                <h3 className="text-base font-semibold text-[#05553F] uppercase mb-2 group-hover:text-[#05553F]/80 transition-colors">
                                    {champion.name}
                                </h3>
                                <p className="text-sm leading-relaxed text-gray-700 font-medium">
                                    {champion.achievement.split(" ").map((word, i) => {
                                        const boldWords = ["Governance", "Corporate", "Certified", "Public", "Accountants", "Credit", "Professionals", "Investment", "Financial", "Analysts", "Human", "Resource", "Forensic", "Fraud", "Examiner", "Chartered", "Institute", "Securities", "Secretaries", "Diploma", "Supply", "Chain", "Management"];
                                        const cleanWord = word.replace(/[,.()\[\]]/g, "");
                                        if (boldWords.includes(cleanWord)) {
                                            return <strong key={i} className="text-[#05553F]">{word} </strong>;
                                        }
                                        return word + " ";
                                    })}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
