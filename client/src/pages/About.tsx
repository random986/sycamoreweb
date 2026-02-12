import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Award, BookOpen, Users, ShieldCheck, ArrowRight, Star, Target, Eye, GraduationCap, Briefcase, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

/** Local assets */
import imgSvg from "@/assets/images/img_svg.svg";

export default function About() {
  return (
    <div className="min-h-screen bg-white" data-testid="page-about">
      <Seo
        title="About Us — Sycamore Development Institute"
        description="Learn about Sycamore Development Institute’s mission, values, and approach to professional education in Kenya."
        path="/about"
      />
      <SiteHeader />

      <main>
        {/* Who We Are Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-white border-t border-gray-100">
          <div className="absolute inset-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover blur-sm" />
          </div>
          <div className="container-pro relative z-10">
            <Reveal>
              <h1 className="text-4xl md:text-5xl font-bold text-[#05553F] mb-8">Who We Are</h1>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="space-y-6 text-gray-700 leading-relaxed text-lg font-normal">
                  <p>
                    Sycamore Development Institute (SDI) is a modern tertiary institution established to offer professional and academic courses in Governance, Accounting and Finance, Business and related areas. The Institution is an affiliate of Sycamore & Associates which specializes in consultancy, institutional development, professional training and research. In the recent years, the institute has attracted students from different economic and social backgrounds, with the goal to bridge the training gap of the blossoming corporate world and business entrepreneurs. The institute continues to maintain dynamic growth in professional courses and trainings tailored to the changing market dynamics.
                  </p>
                </div>
                <div className="space-y-6 text-gray-700 leading-relaxed text-lg font-normal">
                  <p>
                    Our approach to professional development assessment and certification through a flexible and convenient mode makes us a leader in corporate training and development. SDI is an established training institution and is locally accredited by Vocational Education and Trainings (TVETA).
                  </p>
                  <p>
                    Management Development, Assessment and Certification currently includes Kenya Accountants and Secretaries National Examination Board (KASNEB), Kenya Institute of Supplies Management (KISM), Kenya Institute of Management (KIM) and KISEB.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-[#05553F] py-16 text-white text-center">
          <div className="container-pro">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { label: "Courses", val: "20+" },
                { label: "Students", val: "250+" },
                { label: "Instructors", val: "5+" }
              ].map((stat, i) => (
                <Reveal key={i} delayMs={i * 100}>
                  <div className="flex flex-col gap-2">
                    <span className="text-5xl md:text-6xl font-bold tracking-tighter">{stat.val}</span>
                    <span className="text-xl font-medium opacity-90 uppercase tracking-widest">{stat.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Our Courses Grid */}
        <section className="py-24 bg-white">
          <div className="container-pro text-center">
            <Reveal>
              <h2 className="text-3xl font-bold text-[#05553F] mb-16 relative inline-block">
                Our Courses
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#05553F]" />
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-left">
              {[
                { title: "Certified Secretaries (CS)", items: ["Business Governance", "Conflict Management"], icon: GraduationCap },
                { title: "Certified Public Accountants (CPA)", items: ["Public Sector Governance", "Institutional Strengthening"], icon: Briefcase },
                { title: "Accounting and Finance (KASNEB)", items: ["Financial Reporting", "Auditing and Assurance"], icon: TrendingUp },
                { title: "Certified Forensic & Fraud Analyst (CFFE)", items: ["Fraud Prevention", "Compliance and Ethics"], icon: ShieldCheck },
                { title: "Certificates in Leadership & Management (KISM)", items: ["Strategic Leadership", "Public Governance"], icon: Users },
                { title: "Diploma in Corporate Governance", items: ["Legal Framewrok", "Risk Management"], icon: BookOpen }
              ].map((c, i) => (
                <Reveal key={i} delayMs={i * 50}>
                  <div className="group space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#E0F3EE] flex items-center justify-center text-[#05553F] group-hover:bg-[#05553F] group-hover:text-white transition-all shadow-sm">
                      <c.icon size={22} />
                    </div>
                    <h3 className="text-lg font-bold text-[#05553F] leading-tight uppercase tracking-tight">{c.title}</h3>
                    <ul className="space-y-2 text-sm text-gray-500">
                      {c.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#05553F]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Services & Values */}
        <section className="py-24 bg-gray-50">
          <div className="container-pro text-center">
            <Reveal>
              <h2 className="text-3xl font-bold text-[#05553F] mb-16 relative inline-block">
                Our Services
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#05553F]" />
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left mb-24">
              {[
                { title: "Strategic, Institutional and Business Planning", color: "text-[#05553F]", desc: "Preparing institutional strategic plan and performance contract; institutional and management systems audits; business plans; financial resource management systems; human resource management; institutional strengthening and restructuring; change of management. Preparing feasibility studies to guide investment decisions and sustainable starts-ups of business activities." },
                { title: "HR consult", color: "text-[#05553F]", desc: "Staff training and technical support on demand; staff recruitment; corporate governance; any research as may be required; conducting independent training needs assessment." }
              ].map((s, i) => (
                <Reveal key={i}>
                  <div className="space-y-4">
                    <h3 className={cn("text-xl font-bold", s.color)}>{s.title}</h3>
                    <p className="text-gray-600 leading-relaxed font-normal">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <h2 className="text-3xl font-bold text-[#05553F] mb-16 relative inline-block">
                Our Values
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#05553F]" />
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {[
                { title: "Integrity", desc: "Adhering to ethics" },
                { title: "Student Focused", desc: "Our pride is your results" },
                { title: "Excellence", desc: "Always delivering beyond your high set expectations" },
                { title: "Innovation", desc: "Guiding you into high yield results for you and your organization" }
              ].map((v, i) => (
                <Reveal key={i} delayMs={i * 100}>
                  <div className="p-8 bg-white rounded-2xl border border-gray-100 flex items-center gap-6 shadow-sm hover:shadow-md transition-all">
                    <div className="w-12 h-12 rounded-full bg-[#E0F3EE] flex items-center justify-center text-[#05553F] shrink-0">
                      <Star size={24} fill="currentColor" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{v.title}</p>
                      <p className="text-sm text-gray-500">{v.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-24 bg-white">
          <div className="container-pro">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Reveal>
                <div className="relative rounded-3xl overflow-hidden h-[400px] flex flex-col items-center justify-center text-center text-white p-10 group shadow-xl">
                  <div className="absolute inset-0 z-0">
                    <img src="https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?q=80&w=2070&auto=format&fit=crop" alt="Vision" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05553F]/90 to-[#05553F]/40" />
                  </div>
                  <div className="relative z-10 space-y-6">
                    <h3 className="text-3xl font-bold uppercase tracking-tighter">Our Vision</h3>
                    <p className="max-w-md text-lg leading-relaxed">To be the market leader and provide high quality technical training in governance and business courses to make a great cohort to meet the challenges of the dynamic operating environment.</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={200}>
                <div className="relative rounded-3xl overflow-hidden h-[400px] flex flex-col items-center justify-center text-center text-white p-10 group shadow-xl">
                  <div className="absolute inset-0 z-0">
                    <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="Mission" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05553F]/90 to-[#05553F]/40" />
                  </div>
                  <div className="relative z-10 space-y-6">
                    <h3 className="text-3xl font-bold uppercase tracking-tighter">Our Mission</h3>
                    <p className="max-w-md text-lg leading-relaxed">Providing value for results to current business and related career through training, research and consultancy.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Management Team */}
        <section className="py-24 bg-gray-50 overflow-hidden">
          <div className="container-pro">
            <Reveal>
              <h2 className="text-3xl font-bold text-[#05553F] mb-16">Management Team</h2>
            </Reveal>

            <div className="space-y-20">
              {/* Leader 1 */}
              <Reveal>
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
                  <div className="flex-1 space-y-6 order-2 lg:order-1">
                    <h3 className="text-2xl font-bold text-[#05553F]">Dr. Stanely Ontiri - PHD</h3>
                    <div className="text-gray-600 leading-relaxed space-y-4 font-normal">
                      <p>
                        Dr. Stanley Motieri Ontiri is a PhD candidate in the Department of Public Policy and Administration at Kenyatta University in Kenya. His research focuses on public policy and management, specifically examining the influence of indirect individual-based participation on service delivery, as evidenced by his work on the Nairobi City Water and Sewerage Company. He has co-authored academic papers on topics such as the origins of policy, theories of the policy cycle, and qualitative-interpretive methods in policy research.
                      </p>
                    </div>
                  </div>
                  <div className="w-full lg:w-[400px] h-[500px] rounded-3xl overflow-hidden shadow-2xl order-1 lg:order-2">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" alt="Dr. Stanely Ontiri" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                  </div>
                </div>
              </Reveal>

              {/* Leader 2 */}
              <Reveal delayMs={200}>
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
                  <div className="w-full lg:w-[400px] h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop" alt="Joshua Mua" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                  </div>
                  <div className="flex-1 space-y-6">
                    <h3 className="text-2xl font-bold text-[#05553F]">Joshua Mua</h3>
                    <div className="text-gray-600 leading-relaxed space-y-4 font-normal">
                      <p>
                        Joshua Mua is a seasoned expert in corporate governance and compliance, boasting over 15 years of experience. As Executive Director at Sycamore Development Institute of Business and Disaster Management and Managing Partner at Scribe Services, he possesses a profound understanding of both business and legal landscapes. A Certified Secretary, he offers essential advice on company secretarial matters and ensuring statutory compliance across various industries.
                      </p>
                      <p>
                        His core specializations include Corporate Governance, Board Structures, Board evaluations, and Board/Committee Charters. He also actively contributes to the Institute of Certified Public Secretaries of Kenya's Membership and Advocacy committee and provides corporate services to international firms operating in Kenya.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
