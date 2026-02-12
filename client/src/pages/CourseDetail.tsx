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
                    <div className="flex-1 min-w-0 space-y-20">

                        {/* Section: About */}
                        <Reveal>
                            <section id="about">
                                <h2 className="text-[18px] font-black uppercase tracking-[0.2em] text-[#05553F] mb-4">About the Course</h2>
                                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-medium">
                                    {course.aboutText}
                                </div>
                            </section>
                        </Reveal>

                        {/* Section: Who Can Study */}
                        <Reveal delayMs={100}>
                            <section id="study">
                                <h2 className="text-[18px] font-black uppercase tracking-[0.2em] text-[#05553F] mb-4">Who Can Study</h2>
                                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-medium">
                                    {course.whoCanStudy}
                                </div>
                            </section>
                        </Reveal>

                        {/* Section: Mode of Study */}
                        <Reveal delayMs={200}>
                            <section id="mode">
                                <h2 className="text-[18px] font-black uppercase tracking-[0.2em] text-[#05553F] mb-6">Mode of Study</h2>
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
                                <h2 className="text-[18px] font-black uppercase tracking-[0.2em] text-[#05553F] mb-8">Curriculum</h2>
                                {course.curriculum.pathway ? (
                                    <p className="text-gray-700 font-medium text-[16px] leading-relaxed italic">{course.curriculum.pathway}</p>
                                ) : (
                                    <Tabs defaultValue={(course.curriculum.levels || course.curriculum.parts || course.curriculum.modules)?.[0].name} className="w-full">
                                        <TabsList className="w-full justify-start bg-transparent h-auto p-0 mb-8 border-none overflow-x-auto gap-3">
                                            {(course.curriculum.levels || course.curriculum.parts || course.curriculum.modules)?.map((level: any) => (
                                                <TabsTrigger
                                                    key={level.name}
                                                    value={level.name}
                                                    className="rounded-lg bg-gray-50 data-[state=active]:bg-[#05553F] data-[state=active]:text-white px-8 py-3 font-bold text-[13px] uppercase tracking-widest transition-all"
                                                >
                                                    {level.name}
                                                </TabsTrigger>
                                            ))}
                                        </TabsList>

                                        {(course.curriculum.levels || course.curriculum.parts || course.curriculum.modules)?.map((level: any) => (
                                            <TabsContent key={level.name} value={level.name} className="mt-0 outline-none">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                                                    {(level.modules || level.units).map((m: string, mi: number) => (
                                                        <div key={mi} className="flex items-center gap-3 py-2 border-b border-gray-50">
                                                            <FileText className="h-4 w-4 text-[#05553F]/40 shrink-0" />
                                                            <span className="text-[15px] text-gray-700 font-semibold">{m}</span>
                                                        </div>
                                                    ))}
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
                                    <h2 className="text-[18px] font-black uppercase tracking-[0.2em] text-[#05553F] mb-8">Fees Structure</h2>
                                    <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-gray-50 border-b border-gray-100 font-black text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                    <th className="px-8 py-5">Level</th>
                                                    <th className="px-8 py-5">Duration</th>
                                                    <th className="px-8 py-5">Fees</th>
                                                    <th className="px-8 py-5">Per Unit</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-50">
                                                {course.fees.map((f, i) => (
                                                    <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                                        <td className="px-8 py-6 font-bold text-gray-900 text-[14px] uppercase">{f.level}</td>
                                                        <td className="px-8 py-6 text-gray-600 font-medium text-[14px]">{f.duration}</td>
                                                        <td className="px-8 py-6 font-bold text-gray-900 text-[14px]">{f.fees}</td>
                                                        <td className="px-8 py-6 text-gray-500 font-medium text-[14px]">{f.perUnit}</td>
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
                            <Card className="bg-[#05553F] text-white p-8 rounded-2xl border-none shadow-xl">
                                <h3 className="text-xl font-bold mb-4 leading-tight">Register and enhance your professional skills.</h3>
                                <Button
                                    className="w-full bg-white text-[#05553F] hover:bg-gray-100 h-14 rounded-lg font-bold uppercase tracking-wider text-sm shadow-md mt-4"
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
                            <div className="p-6 rounded-2xl border-2 border-[#05553F]/10 bg-[#05553F]/5 flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border border-[#05553F]/20 shadow-sm">
                                    <Clock className="h-5 w-5 text-[#05553F]" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase font-black tracking-widest text-[#05553F]/60">Duration</span>
                                    <span className="text-lg font-bold text-gray-900 leading-none">{course.duration}</span>
                                </div>
                            </div>

                            {/* Entry Qualifications Card */}
                            <div className="p-8 rounded-2xl border-2 border-[#05553F]/10 bg-white">
                                <h4 className="text-[15px] font-black uppercase tracking-widest text-[#05553F] mb-4 border-b border-[#05553F]/10 pb-4">
                                    Entry Qualifications
                                </h4>
                                <ul className="space-y-4">
                                    {course.entryQualifications.map((eq, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="mt-1 bg-[#05553F] rounded-full p-0.5">
                                                <CheckCircle2 className="h-3 w-3 text-white" />
                                            </div>
                                            <span className="text-sm font-semibold text-gray-700 leading-snug">{eq}</span>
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
