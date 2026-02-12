import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Users, Target, Lightbulb, Award } from "lucide-react";

export default function GriTrainings() {
    return (
        <div className="min-h-screen bg-gray-50/30">
            <Seo
                title="GRI Training — Sycamore Development Institute"
                description="Global Reporting Initiative (GRI) Training Partner. Equip your organization to navigate the challenges of an ever-evolving world."
                path="/trainings/gri"
            />
            <SiteHeader />

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 bg-[#05553F] overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1454165833767-027ff33027ef?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center"></div>
                <div className="container-pro relative z-10 text-white text-center">
                    <Reveal>
                        <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-wide drop-shadow-md">
                            GLOBAL REPORTING <br /> INITIATIVE (GRI) TRAINING
                        </h1>
                    </Reveal>
                </div>
            </div>

            <main className="container-pro py-16">
                <div className="flex flex-col lg:flex-row gap-12 relative">
                    {/* Main Content */}
                    <div className="flex-1 space-y-12">
                        {/* Next Cohort */}
                        <div className="text-center">
                            <p className="text-[#05553F] font-bold text-lg mb-2">Next Cohort: 9th - 16th Feb 2026</p>
                            <h2 className="text-2xl font-bold text-[#05553F] mb-8">Enroll for GRI Training!</h2>

                            {/* Calendar */}
                            <div className="p-8 rounded-2xl bg-[#05553F] text-white">
                                <h3 className="text-xl font-bold mb-6 border-b border-white/20 pb-4">Training Calendar 2026</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {[
                                        "Cohort 11 (9th - 16th Feb 2026)",
                                        "Cohort 12 (6th - 13th April 2026)",
                                        "Cohort 13 (1st - 8th June 2026)",
                                        "Cohort 14 (3rd - 10th August 2026)",
                                        "Cohort 15 (5th - 12th October 2026)",
                                        "Cohort 16 (30th Nov - 7th Dec 2026)"
                                    ].map((c) => (
                                        <div key={c} className="p-3 border border-white/30 rounded-lg text-xs font-bold bg-white/5 hover:bg-white/10 transition-colors">
                                            {c}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Training Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { label: "Duration", value: "3 hours daily for 5 days", icon: Calendar },
                                { label: "Mode of Study", value: "Training will be virtual", icon: Users },
                                { label: "Investment", value: "$500", icon: Target }
                            ].map((item) => (
                                <div key={item.label} className="p-6 rounded-xl bg-gray-50 border border-gray-100">
                                    <span className="text-[#05553F] text-[10px] font-black uppercase tracking-widest block mb-1">{item.label}</span>
                                    <span className="text-[15px] font-bold text-gray-800">{item.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6">
                            <p>
                                Traction School of Governance and Business is proud to announce its recent achievement as a Global Reporting Initiative Training Partner. This aligns seamlessly with our overarching vision of establishing ourselves as a preeminent institution in the region, dedicated to providing top-tier training that equips organizations to navigate the challenges of an ever-evolving world.
                            </p>
                            <p>
                                Our commitment extends to facilitating accessibility to the GRI standards for sustainability professionals, enthusiasts, and organizations alike. Given the escalating emphasis on organizations' impact on the planet, it has become imperative for entities to furnish comprehensive reports detailing their ongoing nonfinancial and environmental footprint. In response to this, we have integrated GRI training into our curriculum to bolster the capacity for sustainability reporting.
                            </p>
                        </div>

                        {/* Who Should Enroll Section */}
                        <section className="space-y-4">
                            <h3 className="text-xl font-bold text-[#05553F]">Who Should Enroll?</h3>
                            <p className="text-gray-600">Sustainability professionals, consultants, and anyone occupying a reporting position within an organization.</p>
                        </section>

                        {/* Why Certification Matters */}
                        <section className="space-y-6">
                            <h3 className="text-xl font-bold text-[#05553F]">Why Certification as a GRI Professional Matters:</h3>
                            <div className="space-y-4">
                                {[
                                    { title: "Skill Enhancement", desc: "Elevate your skills as a sustainability professional, consequently enhancing the quality of sustainability disclosure and reporting.", icon: Lightbulb },
                                    { title: "Acknowledgment", desc: "The training serves as a tangible demonstration of your knowledge, capability, and competence.", icon: Award },
                                    { title: "Credibility and Marketability", desc: "Certification acts as a mark of quality assurance for sustainability professionals, augmenting marketability.", icon: Users },
                                    { title: "Continuous Learning", desc: "Ensure the maintenance and upskilling of your knowledge through ongoing education, allowing sustainability professionals to stay abreast of the latest developments in the field.", icon: Target }
                                ].map((item) => (
                                    <div key={item.title} className="p-6 rounded-xl bg-gray-50 border border-gray-100 flex gap-4">
                                        <div className="shrink-0"><item.icon className="h-6 w-6 text-[#05553F]/40" /></div>
                                        <div>
                                            <h4 className="text-[15px] font-bold text-[#05553F] mb-2">{item.title}</h4>
                                            <p className="text-[14px] text-gray-600 font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar Form */}
                    <aside className="w-full lg:w-[380px] shrink-0">
                        <div className="lg:sticky lg:top-32">
                            <Card className="overflow-hidden border-none shadow-2xl rounded-2xl bg-white">
                                <div className="bg-[#05553F] p-6 text-white">
                                    <div className="flex items-center gap-3 mb-4 bg-white rounded p-2">
                                        <div className="bg-[#05553F] text-white text-[8px] font-bold p-1 rounded">GRI</div>
                                        <div className="text-[#05553F] text-[10px] font-bold uppercase tracking-wider">Training Partner</div>
                                        <div className="ml-auto bg-[#05553F] text-white text-[8px] font-bold p-1 rounded rotate-90">2026</div>
                                    </div>
                                    <h3 className="text-xl font-bold leading-tight">Enroll for the GRI Training.</h3>
                                </div>
                                <div className="p-8 space-y-4">
                                    <div className="h-12 border border-gray-100 bg-gray-50 rounded-lg flex items-center px-4 text-gray-500 text-sm">Select a cohort</div>
                                    <Input placeholder="Name" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    <Input placeholder="Company Name" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    <div className="flex gap-2">
                                        <div className="w-16 h-12 border border-gray-100 bg-gray-50 rounded-lg flex items-center justify-center">🇰🇪</div>
                                        <Input placeholder="Mobile Number" className="flex-1 h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    </div>
                                    <Input placeholder="Email Address" type="email" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    <Input placeholder="How did you know about us?" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
                                    <Button className="w-full h-14 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold uppercase tracking-wider text-sm shadow-md mt-4 rounded-lg">
                                        Submit Form
                                    </Button>
                                </div>
                            </Card>
                        </div>
                    </aside>
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
