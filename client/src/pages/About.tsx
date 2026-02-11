import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Award, BookOpen, Users, ShieldCheck, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen" data-testid="page-about">
      <Seo
        title="About Us — SGB Institute"
        description="Learn about SGB Institute’s mission, values, and approach to professional education in Kenya."
        path="/about"
      />
      <SiteHeader />

      <main className="container-pro py-14">
        <Reveal data-testid="about-hero">
          <SectionHeading
            eyebrow="About"
            title="Professional learning, delivered with rigor."
            description="We build programs that respect your time — designed for immediate application, guided by experienced facilitators, and supported by a community."
            data-testid="about-heading"
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-12" data-testid="about-grid">
          <Reveal className="lg:col-span-7" data-testid="about-story">
            <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-7 shadow-pro">
              <div className="font-display text-xl font-extrabold">Our story</div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                SGB Institute exists to close the gap between education and employability. We focus on practical curricula,
                measurable outcomes, and mentorship-driven cohorts — with flexible delivery for learners across Kenya and
                the region.
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Whether you’re switching careers, upgrading your skills, or seeking an edge in your field, our courses
                and trainings are structured to help you build confidence and credibility.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                  data-testid="about-cta-courses"
                >
                  <Link href="/courses">
                    Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl" data-testid="about-cta-contact">
                  <Link href="/contact">Talk to us</Link>
                </Button>
              </div>
            </Card>
          </Reveal>

          <div className="lg:col-span-5 grid gap-5" data-testid="about-values">
            {[
              { icon: ShieldCheck, title: "Integrity", desc: "Transparent outcomes, measurable progress, and credible assessment." },
              { icon: Users, title: "Community", desc: "Cohorts, mentoring, and peer support — you’re not learning alone." },
              { icon: BookOpen, title: "Practicality", desc: "Casework and workflows aligned to real jobs and real tools." },
              { icon: Award, title: "Excellence", desc: "High standards — with the support you need to reach them." },
            ].map((v, i) => (
              <Reveal key={v.title} delayMs={60 + i * 60} data-testid={`about-value-${i}`}>
                <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                      <v.icon className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <div className="font-display font-extrabold">{v.title}</div>
                      <div className="mt-1 text-sm text-muted-foreground leading-relaxed">{v.desc}</div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
