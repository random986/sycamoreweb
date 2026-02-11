import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  return (
    <div className="min-h-screen" data-testid="page-contact">
      <Seo
        title="Contact — SGB Institute"
        description="Get in touch with admissions: ask about intakes, cohorts, pricing, and course selection."
        path="/contact"
      />
      <SiteHeader />

      <main className="container-pro py-14">
        <Reveal data-testid="contact-hero">
          <SectionHeading
            eyebrow="Contact"
            title="Talk to admissions."
            description="Send a message and we’ll guide you to the best intake and pathway."
            data-testid="contact-heading"
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-12" data-testid="contact-grid">
          <Reveal className="lg:col-span-5" data-testid="contact-info">
            <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-7 shadow-pro">
              <div className="font-display text-xl font-extrabold">Reach us</div>
              <div className="mt-5 grid gap-3 text-sm" data-testid="contact-details">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                    <Phone className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-muted-foreground">+254 (0) 700 000 000</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                    <Mail className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-muted-foreground">admissions@sgb.ac.ke</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary/12 to-accent/12 border border-border/70 grid place-items-center">
                    <MapPin className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-muted-foreground">Nairobi, Kenya</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-xs text-muted-foreground" data-testid="contact-note">
                For cohort training or institutional partnerships, include your organization name and preferred schedule.
              </div>
            </Card>
          </Reveal>

          <Reveal className="lg:col-span-7" data-testid="contact-form">
            <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-7 shadow-pro">
              <div className="font-display text-xl font-extrabold">Send a message</div>
              <div className="mt-5 grid gap-3" data-testid="contact-form-fields">
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl bg-background/40"
                  data-testid="contact-name"
                />
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="rounded-xl bg-background/40"
                  data-testid="contact-email"
                />
                <Textarea
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="How can we help?"
                  className="min-h-[140px] rounded-xl bg-background/40"
                  data-testid="contact-message"
                />
                <Button
                  type="button"
                  onClick={() => {
                    // Demo-only action; backend endpoint not defined.
                    alert("Message sent (demo). Admissions will reach you shortly.");
                    setName("");
                    setEmail("");
                    setMsg("");
                  }}
                  className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                  data-testid="contact-submit"
                  disabled={!name.trim() || !email.trim() || !msg.trim()}
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
