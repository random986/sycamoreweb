import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

const faqs = [
  { q: "When are intakes?", a: "We typically run Feb, May, and Sep intakes. Check the homepage highlights for current admissions." },
  { q: "Do you offer online learning?", a: "Yes. Many programs are available online, with optional in-person sessions depending on cohort." },
  { q: "How do I register?", a: "Browse a course or training, click Register, and complete the application form. Admissions will confirm your intake." },
  { q: "Can organizations book cohort trainings?", a: "Yes. Use the Contact page to request a quote and preferred schedule." },
];

export default function FAQsPage() {
  return (
    <div className="min-h-screen" data-testid="page-faqs">
      <Seo
        title="FAQs — SGB Institute"
        description="Frequently asked questions about admissions, intakes, online learning, and registration."
        path="/faqs"
      />
      <SiteHeader />

      <main className="container-pro py-14">
        <Reveal data-testid="faqs-hero">
          <SectionHeading
            eyebrow="FAQs"
            title="Answers — clear and practical."
            description="If you still have questions, contact admissions and we’ll guide you."
            data-testid="faqs-heading"
          />
        </Reveal>

        <Reveal delayMs={80} data-testid="faqs-card">
          <Card className="mt-10 rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-6 shadow-pro">
            <Accordion type="single" collapsible className="w-full" data-testid="faqs-accordion">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`} data-testid={`faq-item-${i}`}>
                  <AccordionTrigger data-testid={`faq-q-${i}`}>{f.q}</AccordionTrigger>
                  <AccordionContent data-testid={`faq-a-${i}`}>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
