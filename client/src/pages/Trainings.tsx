import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useHomeContent } from "@/hooks/use-home-content";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { ArrowRight, Search, GraduationCap, FileX } from "lucide-react";
import { useMemo, useState } from "react";

export default function Trainings() {
  const { data, isLoading, error, refetch } = useHomeContent();
  const [q, setQ] = useState("");

  const trainings = useMemo(() => {
    const list = data?.trainings?.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) ?? [];
    const query = q.trim().toLowerCase();
    if (!query) return list;
    return list.filter((t) => `${t.label} ${t.description}`.toLowerCase().includes(query));
  }, [data, q]);

  return (
    <div className="min-h-screen" data-testid="page-trainings">
      <Seo
        title="Trainings — Sycamore Development Institute"
        description="Short, focused training programs for working professionals — sustainability, leadership, compliance, and more."
        path="/trainings"
      />
      <SiteHeader />

      <main className="container-pro pt-24 pb-14 border-t border-gray-100">
        <Reveal data-testid="trainings-hero">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <SectionHeading
              eyebrow="Trainings"
              title="Short programs. Immediate impact."
              description="Search trainings and open the program page to learn outcomes, schedules, and cohort options."
              data-testid="trainings-heading"
            />
            <div className="w-full lg:w-[420px]" data-testid="trainings-search">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search trainings…"
                  className="pl-10 rounded-xl bg-card/60 backdrop-blur-xl border-border/70"
                  data-testid="trainings-search-input"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {isLoading && (
          <div className="mt-10 rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro" data-testid="trainings-loading">
            Loading trainings…
          </div>
        )}

        {error && (
          <div className="mt-10 rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro" data-testid="trainings-error">
            <div className="font-display text-xl font-extrabold">Couldn’t load trainings</div>
            <p className="mt-2 text-sm text-muted-foreground">The content endpoint may not be ready yet.</p>
            <Button
              onClick={() => refetch()}
              className="mt-5 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
              data-testid="trainings-retry"
            >
              Retry
            </Button>
          </div>
        )}

        {data && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="trainings-grid">
            {trainings.length === 0 ? (
              <div className="sm:col-span-2 lg:col-span-3 rounded-3xl border border-dashed border-border/70 bg-card/40 p-10 text-center text-muted-foreground">
                <FileX className="h-6 w-6 mx-auto" />
                <div className="mt-3 font-display font-extrabold text-foreground">No trainings found</div>
                <div className="mt-2 text-sm">Try a different search term.</div>
              </div>
            ) : (
              trainings.map((t, idx) => (
                <Reveal key={t.id} delayMs={60 + idx * 50} data-testid={`training-card-${idx}`}>
                  <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-display text-lg font-extrabold hover:text-[#FD002A] transition-colors" data-testid={`training-title-${idx}`}>
                          {t.label}
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-4" data-testid={`training-desc-${idx}`}>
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
                        data-testid={`training-open-${idx}`}
                      >
                        <Link href={t.href}>
                          Open program <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </Card>
                </Reveal>
              ))
            )}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
