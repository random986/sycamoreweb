import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Globe2, Handshake, Building2 } from "lucide-react";

export default function SycamoreAfrica() {
  return (
    <div className="min-h-screen" data-testid="page-sycamore-africa">
      <Seo
        title="Sycamore & Co. Africa — Sycamore Development Institute"
        description="Regional partnerships, cohort programs, and professional development across Africa."
        path="/sycamore-africa"
      />
      <SiteHeader />

      <main className="container-pro pt-24 pb-14 border-t border-gray-100">
        <Reveal data-testid="africa-hero">
          <SectionHeading
            eyebrow="Sycamore & Co. Africa"
            title="Regional partnerships, delivered with precision."
            description="This page is a premium placeholder to match the site structure. Plug in real content when available."
            data-testid="africa-heading"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5" data-testid="africa-grid">
          {[
            { icon: Globe2, title: "Regional delivery", desc: "Programs designed for Africa’s fast-moving professional landscape." },
            { icon: Handshake, title: "Partnerships", desc: "Institutional cohorts and bespoke training pathways." },
            { icon: Building2, title: "Corporate learning", desc: "Compliance, reporting, leadership — delivered as measurable outcomes." },
          ].map((c, i) => (
            <Reveal key={c.title} delayMs={60 + i * 60} data-testid={`africa-card-${i}`}>
              <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro hover:shadow-pro-md transition-all duration-300">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                  <c.icon className="h-4 w-4 text-accent" />
                </div>
                <div className="mt-4 font-display text-lg font-extrabold">{c.title}</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                <div className="mt-5">
                  <Button
                    asChild
                    className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                    data-testid={`africa-action-${i}`}
                  >
                    <Link href="/contact">
                      Get in touch <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" className="rounded-xl bg-card/50" data-testid="africa-to-home">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
