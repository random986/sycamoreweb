import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { HeroSlider } from "@/components/HeroSlider";
import { useHomeContent } from "@/hooks/use-home-content";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import {
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  Users,
  Quote,
  FileX,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Local images (no hotlinking) */
import catIct from "@/assets/images/category-ict.jpg";
import catBusiness from "@/assets/images/category-business.jpg";
import catAccounting from "@/assets/images/category-accounting.jpg";
import catSocial from "@/assets/images/category-social.jpg";
import griBanner from "@/assets/images/banner-gri.jpg";
import textureWave from "@/assets/images/texture-wave.jpg";
import avatar1 from "@/assets/images/avatar-01.jpg";
import avatar2 from "@/assets/images/avatar-02.jpg";
import avatar3 from "@/assets/images/avatar-03.jpg";

const localCategoryImage: Record<string, string> = {
  ict: catIct,
  business: catBusiness,
  accounting: catAccounting,
  "social-science": catSocial,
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
        title="SGB Institute — Professional Courses & Trainings in Kenya"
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
            <div className="font-display text-2xl font-extrabold">Couldn’t load content</div>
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

          {/* Highlights / Promo band */}
          <section className="relative overflow-hidden" data-testid="home-highlights">
            <div className="absolute inset-0 opacity-20">
              <img src={textureWave} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="container-pro relative py-12">
              <Reveal data-testid="highlights-reveal">
                <div className="grid gap-4 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <SectionHeading
                      eyebrow="Highlights"
                      title="Study with a plan. Grow with a cohort."
                      description="Fast-moving intakes, discounted bundles, and mentorship tracks — updated by the admin team."
                      data-testid="highlights-heading"
                    />
                  </div>
                  <div className="lg:col-span-8 grid gap-4 md:grid-cols-2">
                    {(data.highlights ?? [])
                      .slice()
                      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                      .slice(0, 4)
                      .map((h, idx) => (
                        <Card
                          key={h.id}
                          className={cn(
                            "rounded-3xl border-border/70 bg-card/70 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300",
                            "relative overflow-hidden",
                          )}
                          data-testid={`highlight-card-${idx}`}
                        >
                          <div className="absolute inset-0 bg-[radial-gradient(600px_280px_at_20%_10%,hsl(var(--accent)/0.16),transparent_65%)]" />
                          <div className="relative">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <div className="font-display text-lg font-extrabold">{h.title}</div>
                                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{h.description}</p>
                              </div>
                              <div className="shrink-0 h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                                <Sparkles className="h-4 w-4 text-accent" />
                              </div>
                            </div>
                            <div className="mt-4">
                              <Button
                                asChild
                                className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                                data-testid={`highlight-cta-${idx}`}
                              >
                                <Link href={h.ctaHref}>
                                  {h.ctaLabel} <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Categories / Schools */}
          <section className="container-pro py-14" data-testid="home-categories">
            <Reveal delayMs={50} data-testid="categories-reveal">
              <SectionHeading
                eyebrow="Schools"
                title="Choose your school. Build your edge."
                description="Programs designed to match how employers hire — practical, current, and guided by working experts."
                data-testid="categories-heading"
              />
            </Reveal>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" data-testid="categories-grid">
              {(data.categories ?? [])
                .slice()
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                .slice(0, 8)
                .map((c, idx) => {
                  const key = (c.key ?? "").toLowerCase();
                  const img = localCategoryImage[key] ?? catBusiness;
                  const badges = safeIntakeBadges(c.badges);
                  return (
                    <Reveal key={c.id} delayMs={80 + idx * 70} data-testid={`category-reveal-${idx}`}>
                      <div
                        className={cn(
                          "rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl shadow-pro hover:shadow-pro-md transition-all duration-300",
                          "overflow-hidden",
                        )}
                        data-testid={`category-card-${idx}`}
                      >
                        <div className="relative h-44">
                          <img src={img} alt={c.label} className="h-full w-full object-cover" data-testid={`category-image-${idx}`} />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
                          <div className="absolute top-3 left-3 flex flex-wrap gap-2" data-testid={`category-badges-${idx}`}>
                            {badges.slice(0, 3).map((b) => (
                              <Badge
                                key={b}
                                className="rounded-full bg-card/75 text-foreground border border-border/70 backdrop-blur-xl"
                                data-testid={`category-badge-${idx}-${b}`}
                              >
                                {b}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="p-5">
                          <div className="font-display text-lg font-extrabold" data-testid={`category-title-${idx}`}>
                            {c.label}
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3" data-testid={`category-description-${idx}`}>
                            {c.description}
                          </p>

                          <div className="mt-4 flex items-center gap-2">
                            <Button
                              asChild
                              className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                              data-testid={`category-cta-${idx}`}
                            >
                              <Link href={c.ctaHref}>
                                {c.ctaLabel} <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                            <Button
                              asChild
                              variant="outline"
                              className="rounded-xl bg-card/50"
                              data-testid={`category-browse-${idx}`}
                            >
                              <Link href="/courses">Browse</Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
            </div>
          </section>

          {/* GRI spotlight */}
          <section className="container-pro pb-14" data-testid="home-gri">
            <Reveal data-testid="gri-reveal">
              <div className="relative overflow-hidden rounded-3xl border border-border/70 shadow-pro-lg bg-card">
                <div className="absolute inset-0">
                  <img src={griBanner} alt="" className="w-full h-full object-cover opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/92 via-background/55 to-background/10" />
                  <div className="absolute inset-0 opacity-20 grain" />
                </div>

                <div className="relative p-7 sm:p-10 lg:p-12 grid gap-8 lg:grid-cols-12 items-end">
                  <div className="lg:col-span-7" data-testid="gri-content">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.20em] text-accent/90">
                      <ShieldCheck className="h-4 w-4" />
                      GRI Training Spotlight
                    </div>
                    <div className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                      Sustainability reporting that stands up to scrutiny.
                    </div>
                    <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                      Learn GRI standards with real-world casework, governance lens, and reporting workflows used by leading organizations in East Africa.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <Button
                        asChild
                        className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all relative overflow-hidden sheen"
                        data-testid="gri-cta"
                      >
                        <Link href="/trainings">Explore GRI Trainings</Link>
                      </Button>
                      <Button asChild variant="outline" className="rounded-xl bg-card/60" data-testid="gri-secondary">
                        <Link href="/contact">Request a cohort quote</Link>
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-2 gap-3" data-testid="gri-stats">
                    {[
                      { icon: Award, label: "Certification-ready", value: "Practical" },
                      { icon: Users, label: "Cohort support", value: "Mentored" },
                      { icon: BookOpen, label: "Casework", value: "Applied" },
                      { icon: GraduationCap, label: "Facilitators", value: "Expert-led" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-2xl glass p-4 shadow-pro">
                        <s.icon className="h-4 w-4 text-accent" />
                        <div className="mt-2 font-display font-extrabold">{s.value}</div>
                        <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* Champions */}
          <section className="container-pro py-14" data-testid="home-champions">
            <Reveal data-testid="champions-heading-reveal">
              <SectionHeading
                eyebrow="CS Champions"
                title="Celebrate standout performance."
                description="Learners who demonstrated discipline, curiosity, and mastery. Updated each cohort."
                data-testid="champions-heading"
              />
            </Reveal>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="champions-grid">
              {(data.champions ?? [])
                .slice()
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                .slice(0, 6)
                .map((ch, idx) => (
                  <Reveal key={ch.id} delayMs={60 + idx * 60} data-testid={`champion-reveal-${idx}`}>
                    <Card
                      className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300"
                      data-testid={`champion-card-${idx}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="font-display text-lg font-extrabold" data-testid={`champion-name-${idx}`}>
                            {ch.name}
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground" data-testid={`champion-cohort-${idx}`}>
                            {ch.cohort}
                          </div>
                        </div>
                        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                          <Award className="h-4 w-4 text-accent" />
                        </div>
                      </div>
                      <Separator className="my-4" />
                      <div className="text-sm leading-relaxed" data-testid={`champion-achievement-${idx}`}>
                        {ch.achievement}
                      </div>
                    </Card>
                  </Reveal>
                ))}
            </div>
          </section>

          {/* Courses by school */}
          <section className="relative py-14" data-testid="home-courses">
            <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_15%_25%,hsl(var(--primary)/0.10),transparent_55%),radial-gradient(900px_520px_at_85%_30%,hsl(var(--accent)/0.10),transparent_55%)]" />
            <div className="container-pro relative">
              <Reveal data-testid="courses-heading-reveal">
                <SectionHeading
                  eyebrow="Courses"
                  title="Browse courses by school"
                  description="Click through for details, or register immediately if you already know what you want."
                  data-testid="courses-heading"
                />
              </Reveal>

              <div className="mt-8 grid gap-5 lg:grid-cols-12" data-testid="courses-layout">
                <Card className="lg:col-span-4 rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro" data-testid="courses-sidebar">
                  <div className="font-display text-lg font-extrabold">How to register</div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    Choose a course, confirm the intake, then complete registration. For cohort pricing, contact admissions.
                  </p>
                  <div className="mt-5 grid gap-2">
                    <Button
                      asChild
                      className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                      data-testid="courses-sidebar-register"
                    >
                      <Link href="/register">Register / Apply</Link>
                    </Button>
                    <Button asChild variant="outline" className="rounded-xl bg-card/50" data-testid="courses-sidebar-contact">
                      <Link href="/contact">Talk to admissions</Link>
                    </Button>
                  </div>

                  <Separator className="my-6" />
                  <div className="grid gap-3 text-sm" data-testid="courses-sidebar-points">
                    {[
                      { icon: ShieldCheck, text: "Clear outcomes & assessment rubrics" },
                      { icon: Users, text: "Cohorts with peer support" },
                      { icon: BookOpen, text: "Practical learning resources" },
                    ].map((p) => (
                      <div key={p.text} className="flex items-start gap-3">
                        <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border/70 grid place-items-center">
                          <p.icon className="h-4 w-4 text-accent" />
                        </div>
                        <div className="leading-snug">{p.text}</div>
                      </div>
                    ))}
                  </div>
                </Card>

                <div className="lg:col-span-8 grid gap-5" data-testid="courses-groups">
                  {(data.courseGroups ?? [])
                    .slice()
                    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                    .slice(0, 6)
                    .map((g, gi) => {
                      const groupCourses = (data.courses ?? [])
                        .filter((c) => c.groupKey === g.key)
                        .slice()
                        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
                      return (
                        <Reveal key={g.id} delayMs={60 + gi * 60} data-testid={`course-group-reveal-${gi}`}>
                          <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <div className="font-display text-lg font-extrabold" data-testid={`course-group-title-${gi}`}>
                                  {g.label}
                                </div>
                                <div className="mt-1 text-xs text-muted-foreground" data-testid={`course-group-key-${gi}`}>
                                  {g.key}
                                </div>
                              </div>
                              <Badge className="rounded-full bg-gradient-to-r from-primary/10 to-accent/10 text-foreground border border-border/70">
                                {groupCourses.length} course{groupCourses.length === 1 ? "" : "s"}
                              </Badge>
                            </div>

                            <div className="mt-4 grid gap-3" data-testid={`course-group-list-${gi}`}>
                              {groupCourses.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-border/70 p-5 text-sm text-muted-foreground flex items-center gap-3">
                                  <FileX className="h-4 w-4" />
                                  No courses found for this group yet.
                                </div>
                              ) : (
                                groupCourses.slice(0, 8).map((c, ci) => (
                                  <div
                                    key={c.id}
                                    className="rounded-2xl border border-border/70 bg-background/40 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                                    data-testid={`course-row-${gi}-${ci}`}
                                  >
                                    <div>
                                      <div className="font-display font-bold" data-testid={`course-title-${gi}-${ci}`}>
                                        {c.title}
                                      </div>
                                      <div className="mt-1 text-xs text-muted-foreground" data-testid={`course-code-${gi}-${ci}`}>
                                        {c.code}
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Button
                                        asChild
                                        variant="outline"
                                        className="rounded-xl bg-card/50"
                                        data-testid={`course-view-${gi}-${ci}`}
                                      >
                                        <Link href={c.viewHref}>View</Link>
                                      </Button>
                                      <Button
                                        asChild
                                        className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                                        data-testid={`course-register-${gi}-${ci}`}
                                      >
                                        <Link href={c.registerHref}>
                                          Register <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                      </Button>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>

                            <div className="mt-4 flex justify-end">
                              <Button asChild variant="ghost" className="rounded-xl" data-testid={`course-group-more-${gi}`}>
                                <Link href="/courses">See all courses</Link>
                              </Button>
                            </div>
                          </Card>
                        </Reveal>
                      );
                    })}
                </div>
              </div>
            </div>
          </section>

          {/* Trainings grid */}
          <section className="container-pro py-14" data-testid="home-trainings">
            <Reveal data-testid="trainings-heading-reveal">
              <SectionHeading
                eyebrow="Trainings"
                title="Short, focused programs — built for working professionals."
                description="From sustainability reporting to leadership and compliance: learn what you can apply immediately."
                data-testid="trainings-heading"
              />
            </Reveal>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="trainings-grid">
              {(data.trainings ?? [])
                .slice()
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                .slice(0, 9)
                .map((t, idx) => (
                  <Reveal key={t.id} delayMs={60 + idx * 50} data-testid={`training-reveal-${idx}`}>
                    <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="font-display text-lg font-extrabold" data-testid={`training-title-${idx}`}>
                            {t.label}
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3" data-testid={`training-description-${idx}`}>
                            {t.description}
                          </p>
                        </div>
                        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                          <GraduationCap className="h-4 w-4 text-accent" />
                        </div>
                      </div>
                      <div className="mt-5">
                        <Button
                          asChild
                          className="w-full rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                          data-testid={`training-cta-${idx}`}
                        >
                          <Link href={t.href}>
                            Explore <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </Card>
                  </Reveal>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Button asChild variant="outline" className="rounded-xl bg-card/50" data-testid="trainings-see-all">
                <Link href="/trainings">See all trainings</Link>
              </Button>
            </div>
          </section>

          {/* Testimonials */}
          <section className="relative py-14" data-testid="home-testimonials">
            <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_20%_30%,hsl(var(--accent)/0.12),transparent_60%),radial-gradient(900px_520px_at_80%_20%,hsl(var(--primary)/0.10),transparent_60%)]" />
            <div className="container-pro relative">
              <Reveal data-testid="testimonials-heading-reveal">
                <SectionHeading
                  eyebrow="Testimonials"
                  title="Trusted by learners building real careers."
                  description="Stories from graduates, career-switchers, and professionals upgrading their skills."
                  data-testid="testimonials-heading"
                />
              </Reveal>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5" data-testid="testimonials-grid">
                {(data.testimonials ?? [])
                  .slice()
                  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                  .slice(0, 6)
                  .map((ts, idx) => (
                    <Reveal key={ts.id} delayMs={70 + idx * 60} data-testid={`testimonial-reveal-${idx}`}>
                      <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                        <div className="flex items-start justify-between gap-4">
                          <Quote className="h-5 w-5 text-accent" />
                          <Badge className="rounded-full bg-gradient-to-r from-primary/10 to-accent/10 text-foreground border border-border/70">
                            Verified
                          </Badge>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-foreground/90" data-testid={`testimonial-quote-${idx}`}>
                          “{ts.quote}”
                        </p>
                        <Separator className="my-5" />
                        <div className="flex items-center gap-3" data-testid={`testimonial-person-${idx}`}>
                          <img
                            src={localAvatars[idx % localAvatars.length]}
                            alt={ts.name}
                            className="h-10 w-10 rounded-2xl object-cover border border-border/70"
                            data-testid={`testimonial-avatar-${idx}`}
                          />
                          <div>
                            <div className="font-display font-extrabold text-sm" data-testid={`testimonial-name-${idx}`}>
                              {ts.name}
                            </div>
                            <div className="text-xs text-muted-foreground" data-testid={`testimonial-role-${idx}`}>
                              {ts.role}
                            </div>
                          </div>
                        </div>
                        <div className="mt-4">
                          <Button asChild variant="ghost" className="rounded-xl" data-testid={`testimonial-link-${idx}`}>
                            <Link href={ts.href}>Read more</Link>
                          </Button>
                        </div>
                      </Card>
                    </Reveal>
                  ))}
              </div>

              <div className="mt-10 flex justify-center">
                <Button
                  asChild
                  className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                  data-testid="testimonials-see-all"
                >
                  <Link href="/testimonials">See all testimonials</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="container-pro py-14" data-testid="home-cta">
            <Reveal data-testid="cta-reveal">
              <div className="rounded-3xl border border-border/70 bg-gradient-to-br from-card/80 to-card/50 backdrop-blur-xl shadow-pro-lg overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(850px_520px_at_15%_20%,hsl(var(--primary)/0.18),transparent_55%),radial-gradient(850px_520px_at_85%_20%,hsl(var(--accent)/0.18),transparent_55%)]" />
                <div className="absolute inset-0 opacity-20 grain" />
                <div className="relative p-8 sm:p-10 lg:p-12 grid gap-8 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-8">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.20em] text-accent/90">
                      <Sparkles className="h-4 w-4" />
                      Ready to begin?
                    </div>
                    <div className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                      Join the next cohort — and learn with momentum.
                    </div>
                    <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                      Start with a single course or build a pathway. We’ll help you select the right program and intake.
                    </p>
                  </div>
                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                    <Button
                      asChild
                      className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all relative overflow-hidden sheen"
                      data-testid="cta-apply"
                    >
                      <Link href="/register">Register / Apply</Link>
                    </Button>
                    <Button asChild variant="outline" className="rounded-xl bg-card/60" data-testid="cta-contact">
                      <Link href="/contact">Contact admissions</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </main>
      )}

      <SiteFooter />
    </div>
  );
}
