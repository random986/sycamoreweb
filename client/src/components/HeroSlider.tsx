import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HomeContentResponse } from "@shared/routes";

/**
 * We do NOT hotlink images. This maps backend imageKey -> local bundled assets.
 * If backend keys differ, we fall back to a tasteful abstract texture.
 */
import heroIct from "@/assets/images/hero-ict.jpg";
import heroBusiness from "@/assets/images/hero-business.jpg";
import heroAccounting from "@/assets/images/hero-accounting.jpg";
import heroClassroom from "@/assets/images/hero-classroom.jpg";
import textureMesh from "@/assets/images/texture-mesh.jpg";

const imageMap: Record<string, string> = {
  "hero-ict": heroIct,
  "hero-business": heroBusiness,
  "hero-accounting": heroAccounting,
  "hero-classroom": heroClassroom,
};

function pickHeroImage(key: string) {
  return imageMap[key] ?? textureMesh;
}

export function HeroSlider({ data }: { data: HomeContentResponse }) {
  const slides = useMemo(
    () => data.slides?.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).filter((s) => s.active) ?? [],
    [data.slides],
  );

  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const go = (next: number) => {
    if (slides.length === 0) return;
    setIndex((prev) => {
      const n = (next + slides.length) % slides.length;
      return n;
    });
  };

  useEffect(() => {
    if (slides.length <= 1) return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => go(index + 1), 7000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, slides.length]);

  const active = slides[index];

  return (
    <section className="relative overflow-hidden" data-testid="hero">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_20%_20%,hsl(var(--accent)/0.20),transparent_55%),radial-gradient(900px_560px_at_82%_30%,hsl(var(--primary)/0.22),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.20] grain" />
      </div>

      <div className="container-pro relative py-10 sm:py-14 lg:py-18">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap gap-2" data-testid="hero-intake-badges">
              <Badge className="rounded-full bg-card/70 text-foreground border border-border/70 backdrop-blur-xl">
                Feb / May / Sep Intakes
              </Badge>
              <Badge className="rounded-full bg-gradient-to-r from-primary/10 to-accent/10 text-foreground border border-border/70">
                Online & In-person
              </Badge>
              <Badge className="rounded-full bg-gradient-to-r from-accent/15 to-primary/15 text-foreground border border-border/70">
                Industry-aligned
              </Badge>
            </div>

            <div className="mt-6">
              <div
                className="text-xs font-bold uppercase tracking-[0.22em] text-accent/90"
                data-testid="hero-eyebrow"
              >
                {active?.eyebrow ?? "Professional Education"}
              </div>

              <h1
                className="mt-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.02] tracking-tight"
                data-testid="hero-title"
              >
                {active?.title ?? "Upskill with confidence. Lead with credibility."}
              </h1>

              <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl" data-testid="hero-subtitle">
                {active?.subtitle ??
                  "Earn practical credentials across ICT, Accounting, Business, and Social Sciences — guided by experienced instructors and supported by a career-ready community."}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
                <Button
                  asChild
                  className={cn(
                    "rounded-xl px-6 py-6 sm:py-5 text-base font-semibold",
                    "bg-gradient-to-r from-primary to-accent text-primary-foreground",
                    "shadow-pro-md hover:shadow-pro-lg transition-all duration-200",
                    "relative overflow-hidden sheen",
                  )}
                  data-testid="hero-cta-primary"
                >
                  <Link href={active?.ctaHref ?? "/register"}>
                    {active?.ctaLabel ?? "Register Now"} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="rounded-xl px-6 py-6 sm:py-5 text-base font-semibold bg-card/60 backdrop-blur-xl border-border/70 hover:bg-card transition-all duration-200"
                  data-testid="hero-cta-secondary"
                >
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl" data-testid="hero-stats">
                {[
                  { label: "Learners", value: "12k+" },
                  { label: "Courses", value: "80+" },
                  { label: "Completion", value: "94%" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xl p-4 shadow-pro"
                    data-testid={`hero-stat-${s.label.toLowerCase()}`}
                  >
                    <div className="font-display text-xl sm:text-2xl font-extrabold">{s.value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-border/70 shadow-pro-lg bg-card" data-testid="hero-media">
              <div className="absolute inset-0 bg-[radial-gradient(700px_500px_at_20%_25%,hsl(var(--accent)/0.22),transparent_65%),radial-gradient(800px_500px_at_78%_20%,hsl(var(--primary)/0.20),transparent_60%)]" />
              <img
                src={pickHeroImage(active?.imageKey ?? "")}
                alt={active?.title ?? "SGB Institute hero"}
                className="relative w-full h-[360px] sm:h-[430px] lg:h-[520px] object-cover"
                data-testid="hero-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div className="rounded-2xl glass p-4 shadow-pro" data-testid="hero-card">
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-accent/90">Next intake</div>
                  <div className="mt-1 font-display text-lg font-extrabold">Admissions open</div>
                  <div className="mt-1 text-xs text-muted-foreground">Secure a seat early — limited cohorts.</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(index - 1)}
                    className="h-10 w-10 rounded-xl glass shadow-pro hover:shadow-pro-md transition-all duration-200 grid place-items-center"
                    data-testid="hero-prev"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(index + 1)}
                    className="h-10 w-10 rounded-xl glass shadow-pro hover:shadow-pro-md transition-all duration-200 grid place-items-center"
                    data-testid="hero-next"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {slides.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-2" data-testid="hero-dots">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-300",
                      i === index ? "w-10 bg-gradient-to-r from-primary to-accent shadow-sm" : "w-2.5 bg-border hover:bg-muted-foreground/40",
                    )}
                    aria-label={`Go to slide ${i + 1}`}
                    data-testid={`hero-dot-${i}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
