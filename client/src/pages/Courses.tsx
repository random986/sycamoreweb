import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useHomeContent } from "@/hooks/use-home-content";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowRight, Search, BookOpen, FileX } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export default function Courses() {
  const { data, isLoading, error, refetch } = useHomeContent();
  const [q, setQ] = useState("");

  const grouped = useMemo(() => {
    const groups = data?.courseGroups?.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) ?? [];
    const courses = data?.courses?.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) ?? [];
    const query = q.trim().toLowerCase();

    return groups.map((g) => {
      const list = courses.filter((c) => c.groupKey === g.key);
      const filtered = query
        ? list.filter((c) => `${c.title} ${c.code}`.toLowerCase().includes(query))
        : list;
      return { group: g, courses: filtered, total: list.length };
    });
  }, [data, q]);

  return (
    <div className="min-h-screen" data-testid="page-courses">
      <Seo
        title="Courses — Sycamore Development Institute"
        description="Browse Sycamore Development Institute courses by school/group, view details, and register for upcoming intakes."
        path="/courses"
      />
      <SiteHeader />

      <main className="container-pro pt-24 pb-14 border-t border-gray-100">
        <Reveal data-testid="courses-hero">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <SectionHeading
              eyebrow="Courses"
              title="Find the right course — fast."
              description="Search across course codes and titles, then register or view details."
              data-testid="courses-heading"
            />

            <div className="w-full lg:w-[420px]" data-testid="courses-search">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by title or code…"
                  className="pl-10 rounded-xl bg-card/60 backdrop-blur-xl border-border/70 focus-visible:ring-ring/15"
                  data-testid="courses-search-input"
                />
              </div>
              <div className="mt-2 text-xs text-muted-foreground" data-testid="courses-search-hint">
                Tip: try “ICT”, “ACCA”, or a code like “BS-101”.
              </div>
            </div>
          </div>
        </Reveal>

        {isLoading && (
          <div className="mt-10 rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro" data-testid="courses-loading">
            Loading courses…
          </div>
        )}

        {error && (
          <div className="mt-10 rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro" data-testid="courses-error">
            <div className="font-display text-xl font-extrabold">Couldn’t load courses</div>
            <p className="mt-2 text-sm text-muted-foreground">
              The content endpoint may not be ready yet.
            </p>
            <Button
              onClick={() => refetch()}
              className="mt-5 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
              data-testid="courses-retry"
            >
              Retry
            </Button>
          </div>
        )}

        {data && (
          <div className="mt-10 grid gap-5" data-testid="courses-groups">
            {grouped.map(({ group, courses, total }, gi) => (
              <Reveal key={group.id} delayMs={60 + gi * 60} data-testid={`courses-group-${gi}`}>
                <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-7 shadow-pro">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <div className="font-display text-xl font-extrabold" data-testid={`courses-group-title-${gi}`}>
                        {group.label}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground" data-testid={`courses-group-key-${gi}`}>
                        {group.key}
                      </div>
                    </div>
                    <Badge
                      className={cn(
                        "rounded-full border border-border/70 text-foreground",
                        "bg-gradient-to-r from-primary/10 to-accent/10",
                      )}
                      data-testid={`courses-group-count-${gi}`}
                    >
                      {courses.length} shown • {total} total
                    </Badge>
                  </div>

                  <div className="mt-5 grid gap-3" data-testid={`courses-group-list-${gi}`}>
                    {courses.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-border/70 p-5 text-sm text-muted-foreground flex items-center gap-3">
                        <FileX className="h-4 w-4" />
                        No matching courses in this group.
                      </div>
                    ) : (
                      courses.slice(0, 999).map((c, ci) => (
                        <div
                          key={c.id}
                          className="rounded-2xl border border-border/70 bg-background/40 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
                          data-testid={`courses-row-${gi}-${ci}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center shrink-0">
                              <BookOpen className="h-4 w-4 text-accent" />
                            </div>
                            <div>
                              <div className="font-display font-extrabold" data-testid={`courses-course-title-${gi}-${ci}`}>
                                {c.title}
                              </div>
                              <div className="mt-1 text-xs text-muted-foreground" data-testid={`courses-course-code-${gi}-${ci}`}>
                                {c.code}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button asChild variant="outline" className="rounded-xl bg-card/50" data-testid={`courses-course-view-${gi}-${ci}`}>
                              <Link href={c.viewHref}>View</Link>
                            </Button>
                            <Button
                              className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                              data-testid={`courses-course-register-${gi}-${ci}`}
                              onClick={() => {
                                const message = `Hi! I'm interested in enrolling for the ${c.title} course. Please provide me with more information.`;
                                const whatsappUrl = `https://wa.me/254726441370?text=${encodeURIComponent(message)}`;
                                window.open(whatsappUrl, '_blank');
                              }}
                            >
                              Register <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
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
