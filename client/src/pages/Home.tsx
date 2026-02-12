import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { HeroSlider } from "@/components/HeroSlider";
import { ChampionsSection } from "@/components/ChampionsSection";
import { useHomeContent } from "@/hooks/use-home-content";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import { ArrowRight, Award, Check, ChevronLeft, ChevronRight, Play, Quote, Users, Sparkles, BookOpen, GraduationCap, ShieldCheck, FileX, Mail, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

/** Local images (no hotlinking) */
import heroAccounting from "@/assets/images/hero-accounting.png";
import heroIct from "@/assets/images/hero-ict.png";
import heroBusiness from "@/assets/images/hero-business.png";
import heroSocial from "@/assets/images/hero-social.png";
import griBanner from "@/assets/images/banner-gri.png";
import textureWave from "@/assets/images/texture-wave.png";
import avatar1 from "@/assets/images/avatar-01.png";
import avatar2 from "@/assets/images/avatar-02.png";
import avatar3 from "@/assets/images/avatar-03.png";
import imgSvg from "@/assets/images/img_svg.svg";
import logoKasneb from "@/assets/images/img_group_2_9_figure_kasnebimage.png";
import logoKuccps from "@/assets/images/img_group_3_9_figure_kuccps.png";
import logoKnec from "@/assets/images/img_group_4_9_figure_knec.png";
import logoNita from "@/assets/images/img_group_5_9_figure_nitalogo.png";
import logoKimoiywo from "@/assets/images/kamoiywo Springs.png";
import logoKiseb from "@/assets/images/kiseb.png";
import logoSummit from "@/assets/images/summit Africa.png";
import logoTveta from "@/assets/images/tveta.png";

const localCategoryImage: Record<string, string> = {
  ict: heroIct,
  business: heroBusiness,
  accounting: heroAccounting,
  "social-science": heroSocial,
};

const localAvatars = [avatar1, avatar2, avatar3];

function safeIntakeBadges(badges?: unknown): string[] {
  if (!Array.isArray(badges)) return [];
  return badges.filter((b) => typeof b === "string") as string[];
}

export default function Home() {
  const { data, isLoading, error, refetch } = useHomeContent();

  return (
    <div className="min-h-screen bg-background" data-testid="page-home">
      <Seo
        title="Sycamore Development Institute — Professional Courses & Trainings in Kenya"
        description="Modern, career-aligned education across ICT, Business, Accounting, and Social Sciences. Flexible intakes, practical teaching, and community support."
        path="/"
      />

      <SiteHeader />

      {isLoading && (
        <main className="container-pro py-16" data-testid="home-loading">
          <div className="rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro">
            <div className="h-6 w-56 bg-muted rounded-lg" />
            <div className="mt-3 h-4 w-[78%] bg-muted rounded-lg" />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-28 bg-muted rounded-2xl" />
              ))}
            </div>
            <div className="mt-6 text-sm text-muted-foreground">Loading content…</div>
          </div>
        </main>
      )}

      {error && (
        <main className="container-pro py-16" data-testid="home-error">
          <div className="rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro">
            <div className="font-display text-2xl font-bold">Couldn’t load content</div>
            <p className="mt-2 text-sm text-muted-foreground">
              The home content endpoint may not be available yet. You can retry, or continue exploring placeholder pages.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => refetch()}
                className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                data-testid="home-retry"
              >
                Retry
              </Button>
              <Button asChild variant="outline" className="rounded-xl" data-testid="home-go-courses">
                <Link href="/courses">Go to Courses</Link>
              </Button>
            </div>
          </div>
        </main>
      )}

      {data && (
        <main data-testid="home-main">
          <HeroSlider data={data} />
          <ChampionsSection />

          {/* School Sections */}
          {[
            {
              id: "accounting-finance",
              name: "Accounting and Finance",
              courses: [
                { code: "CFFE", title: "Certified Forensic Fraud Examiner" },
                { code: "CPA", title: "Certified Public Accountants" },
                { code: "CPFM", title: "Certified Public Finance Manager" },
                { code: "CISI", title: "Chartered Institute for Securities & Investment" },
                { code: "FCRM", title: "Fundamentals of Credit Risk Management" },
              ]
            },
            {
              id: "business",
              name: "Business",
              courses: [
                { code: "CS", title: "Certified Secretaries" },
                { code: "CQP", title: "Certified Quality Professionals" },
                { code: "DQM", title: "Diploma in Quality Management" },
                { code: "CHRP", title: "Certified Human Resource Professionals" },
                { code: "HR", title: "HR Analytics for Human Resource Professionals" },
                { code: "HR", title: "HR Analytics for Executives" },
              ]
            },
            {
              id: "ict",
              name: "ICT",
              courses: [
                { code: "ICDL", title: "International Computer Digital Literacy (ICDL) CORE" },
                { code: "ICT", title: "End User Professional (Computer Packages)" },
                { code: "ICT", title: "Data Analysis" },
                { code: "ICT", title: "Web Programming" },
                { code: "ICT", title: "Graphic Design" },
                { code: "ICT", title: "Software Development" },
              ]
            },
            {
              id: "social-sciences",
              name: "Social Sciences",
              courses: [
                { code: "DCG", title: "Corporate Governance" },
              ]
            }
          ].map((school) => (
            <section key={school.id} className="py-14" data-testid={`school-${school.id}`}>
              <div className="container-pro">
                <Reveal>
                  <div className="text-left mb-10">
                    <h2 className="text-3xl font-display font-medium text-gray-900 tracking-tight">
                      School of <span className="font-bold">{school.name}</span> Courses
                    </h2>
                  </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {school.courses.map((course, idx) => (
                    <Reveal key={idx} delayMs={idx * 100}>
                      <div className={cn(
                        "relative group rounded-[28px] overflow-hidden transition-all duration-500 shadow-sm border border-gray-100/50 hover:shadow-xl hover:-translate-y-1.5",
                        (course as any).highlighted
                          ? "bg-[#05553F] text-white"
                          : (course as any).noHover
                            ? "bg-white text-[#05553F]"
                            : "bg-white text-[#05553F] hover:bg-[#05553F] hover:text-white"
                      )}>
                        <div className="p-8 pt-10 min-h-[290px] flex flex-col relative overflow-hidden">
                          {/* Background Award Icon SVG */}
                          <div className={cn(
                            "absolute top-5 right-5 opacity-10 transition-all duration-500",
                            (course as any).highlighted
                              ? "text-white"
                              : (course as any).noHover
                                ? "text-[#05553F]"
                                : "group-hover:brightness-0 group-hover:invert text-[#05553F]"
                          )}>
                            <img src={imgSvg} alt="Award" className="w-[100px] h-[100px] object-contain" />
                          </div>

                          {/* Tag */}
                          <div className="mb-6">
                            <span className={cn(
                              "px-4 py-1.5 rounded-full text-[15px] font-medium uppercase tracking-widest transition-colors duration-500",
                              (course as any).highlighted
                                ? "bg-white/20 text-white"
                                : "bg-[#f2f5f7] text-[#05553F] group-hover:bg-white/20 group-hover:text-white"
                            )}>
                              {course.code}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className={cn(
                            "text-[25px] font-medium leading-tight mb-auto transition-colors duration-500",
                            (course as any).highlighted ? "text-white" : "text-gray-900 group-hover:text-white"
                          )}>
                            {course.title}
                          </h3>

                          {/* Actions */}
                          <div className={cn(
                            "mt-6 rounded-full p-1 flex items-center justify-between shadow-sm border transition-all duration-500",
                            (course as any).highlighted
                              ? "bg-white/10 border-white/20"
                              : "bg-[#f8fcfb] border-gray-50 group-hover:bg-white/10 group-hover:border-white/20"
                          )}>
                            <Button
                              onClick={() => {
                                const message = `Hi! I'm interested in enrolling for the ${course.title} course. Please provide me with more information.`;
                                const whatsappUrl = `https://wa.me/254726441370?text=${encodeURIComponent(message)}`;
                                window.open(whatsappUrl, '_blank');
                              }}
                              className={cn(
                                "rounded-full px-7 py-5 font-medium text-[15px] transition-all shadow-none h-11",
                                (course as any).highlighted
                                  ? "bg-white text-[#05553F] hover:bg-white/90"
                                  : "bg-[#05553F] hover:bg-[#05553F]/90 text-white group-hover:bg-white group-hover:text-[#05553F]"
                              )}
                            >
                              Register
                            </Button>
                            <Link
                              href="/courses"
                              className={cn(
                                "px-6 font-medium text-[15px] transition-colors",
                                (course as any).highlighted
                                  ? "text-white hover:text-white/80"
                                  : "text-[#05553F] hover:text-[#05553F]/80 group-hover:text-white"
                              )}
                            >
                              View Course
                            </Link>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          ))}

          {/* Trainings section redesigned (v3) */}
          <section className="py-20 bg-[#E0F3EE]" data-testid="home-trainings-redesign">
            <div className="container-pro">
              <Reveal>
                <div className="text-left mb-12">
                  <h2 className="text-4xl font-bold text-[#05553F] tracking-tight">
                    Trainings
                  </h2>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    code: "NITA",
                    title: "National Industrial Training Authority (NITA) Trainings",
                    href: "/trainings/nita"
                  },
                  {
                    code: "GRI",
                    title: "Global Reporting Initiative (GRI) Training",
                    href: "/trainings/gri"
                  },
                  {
                    code: "GRC",
                    title: "GRC & Data Protection",
                    href: "/trainings/grc"
                  }
                ].map((training, idx) => (
                  <Reveal key={idx} delayMs={idx * 150}>
                    <div className="group relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#05553F] to-[#033a2b] p-10 min-h-[350px] flex flex-col items-center justify-center text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all border border-white/10">
                      {/* Large Watermark Icon */}
                      <div className="absolute top-6 right-6 opacity-20 text-white transition-transform duration-700 group-hover:scale-110">
                        <img src={imgSvg} alt="Award" className="w-[180px] h-[180px] object-contain" />
                      </div>

                      {/* Code Pill top-left */}
                      <div className="absolute top-8 left-8">
                        <span className="px-6 py-2 bg-white rounded-full text-[15px] font-medium text-[#05553F] uppercase tracking-wider shadow-md">
                          {training.code}
                        </span>
                      </div>

                      {/* Main Title */}
                      <h3 className="text-[25px] font-medium text-white leading-tight mb-12 mt-12 max-w-[280px] relative z-10">
                        {training.title}
                      </h3>

                      {/* Learn More Action */}
                      <Button
                        asChild
                        className="rounded-full px-10 py-6 bg-white text-[#05553F] hover:bg-white/90 font-medium text-[15px] shadow-pro transition-all group-hover:scale-105 relative z-10"
                      >
                        <Link href={training.href}>Learn More</Link>
                      </Button>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonial Section - Carousel with Green Theme */}
          <section className="py-24 bg-white overflow-hidden">
            <div className="container-pro">
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-6">
                  <h2 className="text-[40px] font-normal text-[#05553F] tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
                    What Our Alumni Say
                  </h2>
                  <Button asChild className="rounded-md px-6 py-3 bg-[#05553F]/10 text-[#05553F] hover:bg-[#05553F] hover:text-white font-medium transition-all flex items-center gap-2 h-12 text-sm border border-[#05553F]/20">
                    <Link href="/testimonials">
                      VIEW ALL TESTIMONIALS <ArrowRight size={16} />
                    </Link>
                  </Button>
                </div>
              </Reveal>

              {(() => {
                const [currentIndex, setCurrentIndex] = useState(0);

                const allTestimonials = [
                  {
                    quote: "My experience pursuing the CPSP-K course at Sycamore Development Institute has been truly transformative.",
                    highlight: "The dedication, professionalism, and in-depth knowledge of the lecturers",
                    rest: "created an engaging and supportive learning environment that made even the most complex topics manageable and rewarding...",
                    name: "CPSP Chris Okeno",
                    title: "PhD(Ongoing) MBA, B.Com, MKISM"
                  },
                  {
                    quote: "I knew that I wanted to earn my Certified Public Secretaries (CPS) certificate from a school with a good reputation. I can equivocally state that",
                    highlight: "I was not disappointed with Sycamore Development Institute.",
                    rest: "Owing to the meticulous care and skill with which all the courses were delivered, I achieved excellence in my studies.",
                    name: "Mary Mwathi Gitonqa",
                    title: "Deputy CEO LSK"
                  },
                  {
                    quote: "Beyond the curriculum,",
                    highlight: "the talks with industry experts provided a bridge to practice.",
                    rest: "With comprehensive support, I successfully passed all exams and emerged top student in Governance Audit exam of April 2023.",
                    name: "Ruth N. Kihurie",
                    title: "Advocate, International Justice Mission"
                  },
                  {
                    quote: "The CPA program at Sycamore was rigorous but incredibly rewarding.",
                    highlight: "The instructors' expertise and dedication",
                    rest: "helped me pass all sections on my first attempt. I'm now working at a Big Four accounting firm, thanks to the solid foundation I received.",
                    name: "John Kamau Njoroge",
                    title: "CPA, Senior Auditor"
                  },
                  {
                    quote: "I enrolled in the CHRP course to advance my HR career, and",
                    highlight: "the practical insights I gained were invaluable.",
                    rest: "The case studies and real-world applications prepared me perfectly for the certification exam and my current role as HR Director.",
                    name: "Sarah Achieng Odhiambo",
                    title: "CHRP, HR Director"
                  },
                  {
                    quote: "The CIFA program exceeded all my expectations.",
                    highlight: "The curriculum was comprehensive and industry-relevant,",
                    rest: "providing me with the analytical skills and knowledge needed to excel in investment analysis. I highly recommend Sycamore to aspiring finance professionals.",
                    name: "Michael Kiprop Koech",
                    title: "CIFA, Investment Analyst"
                  },
                  {
                    quote: "Studying Corporate Governance at Sycamore transformed my understanding of organizational leadership.",
                    highlight: "The quality of instruction and practical approach",
                    rest: "enabled me to implement best practices in my organization immediately. This course was a game-changer for my career.",
                    name: "Patricia Wambui Kariuki",
                    title: "DCG, Corporate Secretary"
                  },
                  {
                    quote: "The ICDL CORE program provided me with essential digital literacy skills.",
                    highlight: "The hands-on training and patient instructors",
                    rest: "made learning enjoyable and effective. I'm now confident in using various software applications in my daily work.",
                    name: "David Omondi Otieno",
                    title: "ICDL Certified, IT Support Specialist"
                  },
                  {
                    quote: "The Certified Forensic Fraud Examiner course was exceptionally comprehensive.",
                    highlight: "The real-world case studies and expert instructors",
                    rest: "equipped me with the skills to detect and prevent fraud effectively. This certification has significantly enhanced my career prospects.",
                    name: "Elizabeth Njeri Maina",
                    title: "CFFE, Fraud Investigation Manager"
                  }
                ];

                const visibleTestimonials = allTestimonials.slice(currentIndex, currentIndex + 3);

                return (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {visibleTestimonials.map((testimonial, idx) => (
                        <Reveal key={currentIndex + idx} delayMs={idx * 100}>
                          <div className="bg-[#05553F]/5 rounded-2xl p-8 border border-[#05553F]/10 flex flex-col h-full hover:shadow-lg hover:border-[#05553F]/30 transition-all">
                            <p className="text-gray-700 leading-relaxed mb-8 text-[15px]">
                              "{testimonial.quote} <strong className="font-bold text-[#05553F]">{testimonial.highlight}</strong> {testimonial.rest}"
                            </p>

                            <div className="mt-auto flex items-center gap-4 pt-6 border-t border-[#05553F]/20">
                              <div className="w-12 h-12 rounded-full bg-[#05553F]/10 flex items-center justify-center shrink-0">
                                <Users size={24} className="text-[#05553F]" />
                              </div>
                              <div>
                                <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
                                <p className="text-xs text-gray-600 mt-0.5">{testimonial.title}</p>
                              </div>
                            </div>
                          </div>
                        </Reveal>
                      ))}
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex items-center justify-center gap-4 mt-12">
                      <button
                        onClick={() => setCurrentIndex(Math.max(0, currentIndex - 3))}
                        disabled={currentIndex === 0}
                        className="w-10 h-10 rounded-full border-2 border-[#05553F] flex items-center justify-center hover:bg-[#05553F] hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[#05553F]"
                      >
                        <ChevronLeft size={20} className="text-current" />
                      </button>
                      <button
                        onClick={() => setCurrentIndex(Math.min(allTestimonials.length - 3, currentIndex + 3))}
                        disabled={currentIndex >= allTestimonials.length - 3}
                        className="w-10 h-10 rounded-full border-2 border-[#05553F] flex items-center justify-center hover:bg-[#05553F] hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[#05553F]"
                      >
                        <ChevronRight size={20} className="text-current" />
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          </section>

          {/* Benefits Section */}
          <section className="py-24 bg-[#E0F3EE] relative overflow-hidden">
            <div className="container-pro relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <Reveal>
                  <div className="relative rounded-[40px] overflow-hidden shadow-2xl group max-w-md mx-auto lg:mx-0">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop"
                      alt="Professional Learning"
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05553F]/40 to-transparent" />
                  </div>
                </Reveal>

                <div className="flex flex-col gap-8">
                  <Reveal delayMs={200}>
                    <h2 className="text-4xl sm:text-5xl font-bold text-[#05553F] tracking-tight leading-tight">
                      Benefits of a Professional Course
                    </h2>
                  </Reveal>

                  <ul className="grid gap-6">
                    {[
                      "Increases your marketability",
                      "Builds professional credibility",
                      "Increases your earning potential",
                      "Gives you a competitive advantage"
                    ].map((benefit, bidx) => (
                      <Reveal key={bidx} delayMs={300 + bidx * 100}>
                        <li className="flex items-center gap-5 group">
                          <div className="w-8 h-8 rounded-full bg-[#05553F] flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                            <Check size={18} className="text-white" strokeWidth={3} />
                          </div>
                          <span className="text-xl font-bold text-[#05553F] leading-snug">
                            {benefit}
                          </span>
                        </li>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          </section>

          {/* Partners & Accreditation Section */}
          <section className="py-20 bg-white" data-testid="home-partners">
            <div className="container-pro">
              <Reveal>
                <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-[#05553F] mb-12">We Are Accredited By</h2>
                  <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <img src={logoKasneb} alt="Kasneb" className="h-14 md:h-16 w-auto object-contain" />
                    <img src={logoKuccps} alt="KUCCPS" className="h-10 md:h-12 w-auto object-contain" />
                    <img src={logoKiseb} alt="KISEB" className="h-12 md:h-14 w-auto object-contain" />
                    <img src={logoNita} alt="NITA" className="h-12 md:h-14 w-auto object-contain" />
                    <img src={logoTveta} alt="TVETA" className="h-16 md:h-20 w-auto object-contain" />
                  </div>
                </div>
              </Reveal>

              <Separator className="my-20 opacity-50" />

              <Reveal delayMs={200}>
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-[#05553F] mb-12">Our Partners</h2>
                  <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <img src={logoKnec} alt="KNEC" className="h-16 md:h-20 w-auto object-contain" />
                    <img src={logoKimoiywo} alt="Kimoiywo Springs" className="h-16 md:h-20 w-auto object-contain" />
                    <img src={logoSummit} alt="Summit Africa" className="h-16 md:h-20 w-auto object-contain" />
                  </div>
                </div>
              </Reveal>
            </div>
          </section >
        </main >
      )
      }

      <SiteFooter />
    </div >
  );
}
