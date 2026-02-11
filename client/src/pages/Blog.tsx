import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, FileText } from "lucide-react";

const posts = [
  {
    id: "p1",
    title: "How to choose a course that matches your career goals",
    excerpt:
      "A practical framework: role → skills → projects → credentials — and how to make decisions with clarity.",
    href: "/blog/how-to-choose",
  },
  {
    id: "p2",
    title: "GRI reporting: what employers look for in sustainability roles",
    excerpt:
      "From governance and materiality to writing credible disclosures — a short overview of what matters.",
    href: "/blog/gri-employers",
  },
  {
    id: "p3",
    title: "Study discipline: a simple system that works for busy professionals",
    excerpt:
      "Time blocks, weekly reviews, and the one habit that prevents burnout while you upskill.",
    href: "/blog/study-discipline",
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen" data-testid="page-blog">
      <Seo
        title="Blog — SGB Institute"
        description="Guides and insights on professional learning, sustainability reporting, and career growth."
        path="/blog"
      />
      <SiteHeader />

      <main className="container-pro py-14">
        <Reveal data-testid="blog-hero">
          <SectionHeading
            eyebrow="Blog"
            title="Insights for professional growth."
            description="Placeholder blog UI (no CMS endpoints in current API contract)."
            data-testid="blog-heading"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="blog-grid">
          {posts.map((p, idx) => (
            <Reveal key={p.id} delayMs={60 + idx * 60} data-testid={`blog-post-${idx}`}>
              <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                  <FileText className="h-4 w-4 text-accent" />
                </div>
                <div className="mt-4 font-display text-lg font-extrabold">{p.title}</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
                <div className="mt-5">
                  <Button
                    asChild
                    className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                    data-testid={`blog-read-${idx}`}
                  >
                    <Link href={p.href}>
                      Read <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" className="rounded-xl bg-card/50" data-testid="blog-back-home">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
