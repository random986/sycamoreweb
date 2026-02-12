import Seo from "@/components/Seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "wouter";
import { useState } from "react";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <div className="min-h-screen" data-testid="page-register">
      <Seo
        title="Register / Apply — Sycamore Development Institute"
        description="Apply for upcoming intakes. Share your interests and we’ll guide you to the best program."
        path="/register"
      />
      <SiteHeader />

      <main className="container-pro py-16">
        <Reveal data-testid="register-card">
          <div className="max-w-2xl mx-auto">
            <Card className="rounded-3xl border-border/70 bg-card/60 backdrop-blur-xl p-8 shadow-pro-lg">
              <div className="font-display text-2xl font-extrabold">Apply for the next intake</div>
              <div className="mt-2 text-sm text-muted-foreground">
                This is a polished application UI. Submission is a demo action unless you add an API endpoint.
              </div>

              <div className="mt-6 grid gap-3" data-testid="register-form">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                    className="rounded-xl bg-background/40"
                    data-testid="register-name"
                  />
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="rounded-xl bg-background/40"
                    data-testid="register-email"
                  />
                </div>

                <Input
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  placeholder="Course or training you’re interested in"
                  className="rounded-xl bg-background/40"
                  data-testid="register-interest"
                />

                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any notes (preferred intake, background, questions)…"
                  className="min-h-[140px] rounded-xl bg-background/40"
                  data-testid="register-notes"
                />

                <Button
                  type="button"
                  onClick={() => {
                    alert("Application submitted (demo).");
                    setFullName("");
                    setEmail("");
                    setInterest("");
                    setNotes("");
                  }}
                  className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-pro hover:shadow-pro-md transition-all"
                  data-testid="register-submit"
                  disabled={!fullName.trim() || !email.trim() || !interest.trim()}
                >
                  Submit application
                </Button>

                <div className="text-xs text-muted-foreground">
                  Already have an account?{" "}
                  <Link href="/login" className="text-foreground hover:underline" data-testid="register-to-login">
                    Login
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
