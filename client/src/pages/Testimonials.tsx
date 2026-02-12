import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useHomeContent } from "@/hooks/use-home-content";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Quote, ArrowRight } from "lucide-react";

import avatar1 from "@/assets/images/avatar-01.png";
import avatar2 from "@/assets/images/avatar-02.png";
import avatar3 from "@/assets/images/avatar-03.png";

const localAvatars = [avatar1, avatar2, avatar3];

export default function TestimonialsPage() {
  const { data, isLoading, error, refetch } = useHomeContent();

  return (
    <div className="min-h-screen" data-testid="page-testimonials">
      <Seo
        title="Testimonials — Sycamore Development Institute"
        description="Hear from Sycamore learners and professionals who upgraded their skills through our courses and trainings."
        path="/testimonials"
      />
      <SiteHeader />

      <main className="container-pro pt-24 pb-14 border-t border-gray-100">
        <Reveal data-testid="testimonials-hero">
          <SectionHeading
            eyebrow="Testimonials"
            title="Learner stories, measurable outcomes."
            description="We focus on practical training. Our learners focus on progress."
            data-testid="testimonials-heading"
          />
        </Reveal>

        {isLoading && (
          <div className="mt-10 rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro" data-testid="testimonials-loading">
            Loading testimonials…
          </div>
        )}

        {error && (
          <div className="mt-10 rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro" data-testid="testimonials-error">
            <div className="font-display text-xl font-extrabold">Couldn’t load testimonials</div>
            <p className="mt-2 text-sm text-muted-foreground">The content endpoint may not be ready yet.</p>
            <Button
              onClick={() => refetch()}
              className="mt-5 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
              data-testid="testimonials-retry"
            >
              Retry
            </Button>
          </div>
        )}

        {data && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="testimonials-grid">
            {(data.testimonials ?? [])
              .slice()
              .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
              .map((t, idx) => (
                <Reveal key={t.id} delayMs={60 + idx * 50} data-testid={`testimonial-${idx}`}>
                  <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                    <div className="flex items-start justify-between gap-4">
                      <Quote className="h-5 w-5 text-accent" />
                      <Badge className="rounded-full bg-gradient-to-r from-primary/10 to-accent/10 text-foreground border border-border/70">
                        Learner
                      </Badge>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/90" data-testid={`testimonial-quote-${idx}`}>
                      “{t.quote}”
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                      <img
                        src={localAvatars[idx % localAvatars.length]}
                        alt={t.name}
                        className="h-10 w-10 rounded-2xl object-cover border border-border/70"
                        data-testid={`testimonial-avatar-${idx}`}
                      />
                      <div>
                        <div className="font-display font-extrabold text-sm" data-testid={`testimonial-name-${idx}`}>
                          {t.name}
                        </div>
                        <div className="text-xs text-muted-foreground" data-testid={`testimonial-role-${idx}`}>
                          {t.role}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <Button asChild variant="ghost" className="rounded-xl" data-testid={`testimonial-open-${idx}`}>
                        <Link href={t.href}>
                          Open story <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </Card>
                </Reveal>
              ))}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
