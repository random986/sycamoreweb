import { Link } from "wouter";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden" data-testid="site-footer">
      <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_15%_20%,hsl(var(--accent)/0.18),transparent_60%),radial-gradient(800px_500px_at_85%_30%,hsl(var(--primary)/0.14),transparent_55%)]" />
      <div className="container-pro relative py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md" data-testid="footer-blurb">
              SGB Institute delivers rigorous, career-aligned training across ICT, Business, Accounting, and Social Sciences—
              designed for working professionals and ambitious graduates.
            </p>

            <div className="mt-6 grid gap-2 text-sm" data-testid="footer-contact">
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent" />
                Nairobi, Kenya
              </div>
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-accent" />
                admissions@sgb.ac.ke
              </div>
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-accent" />
                +254 (0) 700 000 000
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8" data-testid="footer-links">
            <div>
              <div className="font-display font-bold text-sm">Academics</div>
              <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
                <Link href="/courses" className="hover:text-foreground transition" data-testid="footer-courses">
                  Courses
                </Link>
                <Link href="/trainings" className="hover:text-foreground transition" data-testid="footer-trainings">
                  Trainings
                </Link>
                <Link href="/students" className="hover:text-foreground transition" data-testid="footer-students">
                  Students
                </Link>
                <Link href="/faqs" className="hover:text-foreground transition" data-testid="footer-faqs">
                  FAQs
                </Link>
              </div>
            </div>

            <div>
              <div className="font-display font-bold text-sm">Institute</div>
              <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
                <Link href="/about" className="hover:text-foreground transition" data-testid="footer-about">
                  About Us
                </Link>
                <Link href="/sgb-africa" className="hover:text-foreground transition" data-testid="footer-africa">
                  SGB & Co. Africa
                </Link>
                <Link href="/blog" className="hover:text-foreground transition" data-testid="footer-blog">
                  Blog
                </Link>
                <Link href="/contact" className="hover:text-foreground transition" data-testid="footer-contact-link">
                  Contact
                </Link>
              </div>
            </div>

            <div>
              <div className="font-display font-bold text-sm">Account</div>
              <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
                <Link href="/login" className="hover:text-foreground transition" data-testid="footer-login">
                  Login
                </Link>
                <Link href="/register" className="hover:text-foreground transition" data-testid="footer-register">
                  Register
                </Link>
                <Link href="/admin" className="hover:text-foreground transition" data-testid="footer-admin">
                  Admin
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xl p-5 shadow-pro" data-testid="footer-newsletter">
              <div className="font-display font-bold">Admissions updates</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Get intake alerts, new course releases, and scholarship news.
              </p>
              <div className="mt-4 flex gap-2">
                <Input
                  placeholder="Email address"
                  className="rounded-xl"
                  data-testid="newsletter-email"
                />
                <Button
                  type="button"
                  onClick={() => {
                    // UX: frontend-only sample action
                    alert("Thanks — you’re subscribed (demo).");
                  }}
                  className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/15 hover:shadow-xl transition-all"
                  data-testid="newsletter-submit"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-3 text-xs text-muted-foreground" data-testid="newsletter-disclaimer">
                By subscribing you agree to receive email communications from SGB Institute.
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border/70 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
          <div data-testid="footer-copyright">
            © {new Date().getFullYear()} SGB Institute. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="hover:text-foreground transition"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-testid="footer-back-to-top"
            >
              Back to top
            </button>
            <Link href="/privacy" className="hover:text-foreground transition" data-testid="footer-privacy">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition" data-testid="footer-terms">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
