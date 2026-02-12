import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BadgeCheck, Calendar, ClipboardList, ArrowRight } from "lucide-react";

export default function Students() {
  return (
    <div className="min-h-screen" data-testid="page-students">
      <Seo
        title="Students — Sycamore Development Institute"
        description="Student resources: onboarding, schedules, support, and progress tracking (UI placeholder)."
        path="/students"
      />
      <SiteHeader />

      <main className="container-pro pt-24 pb-14 border-t border-gray-100">
        <Reveal data-testid="students-hero">
          <SectionHeading
            eyebrow="Students"
            title="Support that keeps you moving."
            description="A dedicated student portal can plug in here — this page provides a premium UI skeleton."
            data-testid="students-heading"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5" data-testid="students-grid">
          {[
            {
              icon: ClipboardList,
              title: "Onboarding checklist",
              desc: "Know what to set up before your first session: accounts, resources, expectations.",
            },
            {
              icon: Calendar,
              title: "Schedules",
              desc: "Cohort timetables, session links, and reminders in one place.",
            },
            {
              icon: BadgeCheck,
              title: "Progress milestones",
              desc: "Track assessments, projects, and competencies — with clarity.",
            },
          ].map((c, i) => (
            <Reveal key={c.title} delayMs={60 + i * 60} data-testid={`students-card-${i}`}>
              <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                  <c.icon className="h-4 w-4 text-accent" />
                </div>
                <div className="mt-4 font-display text-lg font-extrabold">{c.title}</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                <div className="mt-5">
                  <Button
                    type="button"
                    onClick={() => alert("Student portal feature (demo).")}
                    className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                    data-testid={`students-action-${i}`}
                  >
                    Open <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" className="rounded-xl bg-card/50" data-testid="students-to-register">
            <Link href="/register">Apply for next intake</Link>
          </Button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
