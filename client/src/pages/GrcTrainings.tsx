import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Clock, BookOpen, ShieldCheck } from "lucide-react";

export default function GrcTrainings() {
    return (
        <div className="min-h-screen bg-gray-50/30">
            <Seo
                title="GRC & Data Protection — Sycamore Development Institute"
                description="Master the critical intersection of governance, risk management, and compliance."
                path="/trainings/grc"
            />
            <SiteHeader />

            {/* Hero Section */}
            <div className="relative pt-44 pb-32 bg-[#05553F] overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center"></div>
                <div className="container-pro relative z-10 text-white">
                    <Reveal>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                            GRC & Data Protection
                        </h1>
                    </Reveal>
                </div>
            </div>

            <main className="container-pro py-16">
                <div className="flex flex-col lg:flex-row gap-12 relative">
                    {/* Main Content */}
                    <div className="flex-1 space-y-12">
                        <section className="space-y-4">
                            <h3 className="text-xl font-bold text-[#05553F]">About the Course</h3>
                            <p className="text-gray-600 leading-relaxed font-medium">
                                Master the critical intersection of governance, risk management, and compliance. This comprehensive course equips IT professionals, compliance officers, and business leaders with the frameworks, tools, and practical skills needed to protect organizations and advance their careers in today's dynamic global cybersecurity landscape.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h3 className="text-xl font-bold text-[#05553F]">Who Can Study</h3>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "IT Professionals seeking to expand into GRC roles",
                                    "Compliance Officers building cybersecurity expertise",
                                    "Risk Managers focusing on cyber risk",
                                    "Business Leaders overseeing security governance",
                                    "Security Analysts advancing to strategic roles",
                                    "Audit Professionals specializing in IT and security"
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-gray-600 font-semibold text-[15px]">
                                        <div className="h-1.5 w-1.5 rounded-full bg-[#05553F]"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className="space-y-6">
                            <h3 className="text-xl font-bold text-[#05553F]">Course Outline</h3>
                            <div className="space-y-3">
                                {[
                                    "Module 1: Introduction to GRC Framework",
                                    "Module 2: GRC Business Value",
                                    "Module 3: Cybersecurity Governance Frameworks",
                                    "Module 4: Policy Development & Stakeholder Engagement",
                                    "Module 5: Risk Assessment Methodologies",
                                    "Module 6: Third-Party Risk & Vendor Management",
                                    "Module 7: Kenya Data Protection Act",
                                    "Module 8: Integrated GRC Programs & Future Trends"
                                ].map((m) => (
                                    <div key={m} className="p-4 rounded-lg bg-gray-50 border-l-4 border-[#05553F] font-bold text-gray-800 text-[15px]">
                                        {m}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h3 className="text-xl font-bold text-[#05553F]">Course Deliverables</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[
                                    "Certificate of Completion",
                                    "Access to course resources, templates, and case studies",
                                    "Hands-on projects and real-world simulations",
                                    "Networking opportunities with GRC and cybersecurity professionals"
                                ].map((d) => (
                                    <div key={d} className="flex items-start gap-3">
                                        <ShieldCheck className="h-5 w-5 text-[#05553F] shrink-0 mt-1" />
                                        <span className="text-gray-600 font-bold text-[15px]">{d}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <aside className="w-full lg:w-[380px] shrink-0">
                        <div className="lg:sticky lg:top-32 space-y-8">
                            {/* Registration Card */}
                            <Card className="overflow-hidden border-none shadow-2xl rounded-2xl bg-white">
                                <div className="bg-[#05553F] p-6 text-white">
                                    <h3 className="text-xl font-bold">Register and Transform your Cybersecurity Career</h3>
                                </div>
                                <div className="p-8 space-y-4">
                                    <Input placeholder="Name" className="h-12 border-gray-100 bg-gray-50 rounded-lg" />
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

                            {/* Details Card */}
                            <div className="p-8 rounded-2xl border-2 border-[#05553F]/20 bg-[#F0F9F6] space-y-6">
                                <div className="flex items-center gap-4">
                                    <Clock className="h-5 w-5 text-[#05553F]" />
                                    <div>
                                        <span className="text-xs font-black text-[#05553F] block uppercase tracking-widest">Duration</span>
                                        <span className="font-bold text-gray-800">8 Weeks</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <BookOpen className="h-5 w-5 text-[#05553F]" />
                                    <div>
                                        <span className="text-xs font-black text-[#05553F] block uppercase tracking-widest">Mode of Learning</span>
                                        <span className="font-bold text-gray-800">Online</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <ShieldCheck className="h-5 w-5 text-[#05553F]" />
                                    <div>
                                        <span className="text-xs font-black text-[#05553F] block uppercase tracking-widest">Investment</span>
                                        <span className="font-bold text-gray-800">Ksh 40,000</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
