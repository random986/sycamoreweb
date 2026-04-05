import { useRoute, Link } from "wouter";
import { courseData } from "@/lib/course-data";
import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    CheckCircle2,
    Clock,
    ChevronRight,
    FileText,
    Download,
    Calendar,
    BookOpen,
    Users,
    Layout,
    ArrowRight,
    Award
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CourseDetail() {
    const [match, params] = useRoute("/courses/:slug");
    const slug = params?.slug;
    const course = slug ? courseData[slug] : null;

    if (!course) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
                <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
                <p className="text-gray-600 mb-8">The course you are looking for does not exist or has been moved.</p>
                <Button asChild>
                    <Link href="/courses">Back to Courses</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <Seo
                title={`${course.title} — Sycamore Development Institute`}
                description={course.aboutText.slice(0, 160)}
                path={`/courses/${course.slug}`}
            />
            <SiteHeader />

            {/* Hero Section */}
            <section className="relative pt-44 pb-32 overflow-hidden bg-[#05553F]">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                        alt="Professional Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#05553F] to-transparent" />
                </div>

                <div className="container-pro relative z-10 text-white">
                    <Reveal>
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center px-4 py-1.5 rounded bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-sm tracking-widest uppercase mb-6">
                                {course.code}
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] mb-6 drop-shadow-sm">
                                {course.title}
                            </h1>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Content Section */}
            <main className="container-pro py-20">
                <div className="flex flex-col lg:flex-row gap-16 relative">

                    {/* Main Content (Left Column) */}
                    <div className="flex-1 min-w-0 space-y-8">

                        {/* Section: About */}
                        <Reveal>
                            <section id="about">
                                <h2 className="text-xl font-medium text-[#05553F] mb-4">About the Course</h2>
                                <div className="prose max-w-none text-gray-700 leading-relaxed text-sm">
                                    {course.aboutText}
                                </div>
                            </section>
                        </Reveal>

                        {/* Section: Who Can Study */}
                        <Reveal delayMs={100}>
                            <section id="study">
                                <h2 className="text-xl font-medium text-[#05553F] mb-4">Who Can Study</h2>
                                <div className="prose max-w-none text-gray-700 leading-relaxed text-sm">
                                    {course.whoCanStudy}
                                </div>
                            </section>
                        </Reveal>

                        {/* Section: Mode of Study */}
                        <Reveal delayMs={200}>
                            <section id="mode">
                                <h2 className="text-xl font-medium text-[#05553F] mb-5">Mode of Study</h2>
                                <div className="grid grid-cols-1 gap-4">
                                    {course.modeOfStudy.map((mode, i) => (
                                        <div key={i} className="flex items-center gap-4 group">
                                            <div className="h-8 w-8 rounded bg-gray-50 flex items-center justify-center font-bold text-[#05553F] border border-gray-100">
                                                {i + 1}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[15px] font-bold text-gray-900">{mode.split(":")[0]}</span>
                                                <span className="text-[14px] text-gray-500 font-medium">{mode.split(":")[1] || ""}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </Reveal>

                        {/* Section: Curriculum */}
                        <Reveal delayMs={300}>
                            <section id="curriculum">
                                <h2 className="text-xl font-medium text-[#05553F] mb-6">Curriculum</h2>
                                {course.curriculum.pathway ? (
                                    <p className="text-gray-700 font-medium text-[16px] leading-relaxed italic">{course.curriculum.pathway}</p>
                                ) : (
                                    <Tabs key={course.slug} defaultValue={(course.curriculum.levels || course.curriculum.parts || course.curriculum.modules)?.[0].name} className="w-full">
                                        <TabsList className="w-full justify-start bg-transparent h-auto p-0 mb-8 border-none overflow-x-auto gap-2">
                                            {(course.curriculum.levels || course.curriculum.parts || course.curriculum.modules)?.map((level: any) => (
                                                <TabsTrigger
                                                    key={level.name}
                                                    value={level.name}
                                                    className="rounded-md bg-[#f8f9fa] data-[state=active]:bg-[#05553F] data-[state=active]:text-white text-gray-500 px-8 py-3 font-bold text-xs uppercase tracking-widest transition-all"
                                                >
                                                    {level.name}
                                                </TabsTrigger>
                                            ))}
                                        </TabsList>

                                        {(course.curriculum.levels || course.curriculum.parts || course.curriculum.modules)?.map((level: any) => (
                                            <TabsContent key={level.name} value={level.name} className="mt-0 outline-none">
                                                <div className="flex flex-col gap-1">
                                                    {(level.modules || level.units).map((m: string, mi: number) => {
                                                        const isBullet = m.trim().startsWith('•');
                                                        return (
                                                            <div key={mi} className={cn("flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-none", isBullet ? "pl-8 border-none py-1.5" : "")}>
                                                                {!isBullet && <FileText className="h-[18px] w-[18px] text-[#05553F]/40 shrink-0 mt-0.5" />}
                                                                <span className={cn("text-[15px] leading-relaxed", isBullet ? "text-gray-600 font-medium text-[14.5px]" : "text-gray-700 font-semibold")}>{m}</span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </TabsContent>
                                        ))}
                                    </Tabs>
                                )}
                            </section>
                        </Reveal>

                        {/* Section: Fees */}
                        {course.fees && (
                            <Reveal delayMs={400}>
                                <section id="fees">
                                    <h2 className="text-xl font-medium text-[#05553F] mb-5">Fees Structure</h2>
                                    <div className="overflow-x-auto w-full mb-8">
                                        <table className="w-full text-left border-collapse border border-gray-300 min-w-[600px]">
                                            <thead>
                                                <tr>
                                                    <th className="px-5 py-3 border border-gray-300 font-bold text-[11px] uppercase text-slate-600 bg-white">Level</th>
                                                    <th className="px-5 py-3 border border-gray-300 font-bold text-[11px] uppercase text-slate-600 bg-white">Duration</th>
                                                    <th className="px-5 py-3 border border-gray-300 font-bold text-[11px] uppercase text-slate-600 bg-white">Fees</th>
                                                    <th className="px-5 py-3 border border-gray-300 font-bold text-[11px] uppercase text-slate-600 bg-white">Per Unit</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {course.fees.map((f, i) => (
                                                    <tr key={i} className="bg-white">
                                                        <td className="px-5 py-3 border border-gray-300 font-medium text-slate-600 text-[13px] uppercase">{f.level}</td>
                                                        <td className="px-5 py-3 border border-gray-300 font-medium text-slate-600 text-[13px]">{f.duration}</td>
                                                        <td className="px-5 py-3 border border-gray-300 font-medium text-slate-600 text-[13px]">{f.fees}</td>
                                                        <td className="px-5 py-3 border border-gray-300 font-medium text-slate-600 text-[13px]">{f.perUnit}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    {course.feesText && <p className="mt-6 text-gray-500 font-medium italic text-sm">{course.feesText}</p>}
                                </section>
                            </Reveal>
                        )}

                    </div>

                    {/* Sidebar (Right Column - Sticky) */}
                    <aside className="w-full lg:w-[350px] shrink-0">
                        <div className="lg:sticky lg:top-32 space-y-8">
                            {/* Registration Card */}
                            <Card className="bg-[#05553F] text-white p-6 rounded-lg border-none shadow-sm">
                                <h3 className="text-lg font-bold mb-3 leading-tight">Register and enhance your professional skills.</h3>
                                <Button
                                    className="w-full bg-white text-[#05553F] hover:bg-gray-50 h-12 rounded font-bold uppercase tracking-wider text-xs shadow-sm mt-3"
                                    onClick={() => {
                                        const message = `Hi! I'm interested in enrolling for the ${course.title} course. Please provide me with more information.`;
                                        const whatsappUrl = `https://wa.me/254726441370?text=${encodeURIComponent(message)}`;
                                        window.open(whatsappUrl, '_blank');
                                    }}
                                >
                                    Register Today <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Card>

                            {/* Duration Card */}
                            <div className="p-5 rounded-lg border-2 border-[#05553F]/20 bg-white flex items-center gap-3">
                                <div className="h-6 w-6 rounded-full bg-[#05553F]/10 flex items-center justify-center">
                                    <Clock className="h-3 w-3 text-[#05553F]" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-[#05553F]">Duration:</span>
                                    <span className="text-xs font-semibold text-gray-700">{course.duration}</span>
                                </div>
                            </div>

                            {/* Entry Qualifications Card */}
                            <div className="p-5 rounded-lg border-2 border-[#05553F]/20 bg-white">
                                <h4 className="text-sm font-bold text-[#05553F] mb-3">
                                    Entry Qualifications
                                </h4>
                                <div className="w-4 h-0.5 bg-[#05553F] mb-4"></div>
                                <ul className="space-y-3">
                                    {course.entryQualifications.map((eq, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="mt-0.5 bg-[#05553F] rounded-full p-0.5 shrink-0">
                                                <CheckCircle2 className="h-3 w-3 text-white" />
                                            </div>
                                            <span className="text-xs text-[#05553F] font-medium leading-snug">{eq}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
