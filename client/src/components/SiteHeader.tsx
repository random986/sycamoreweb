import { Link, useLocation } from "wouter";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Phone, Mail, Menu, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems: Array<{ label: string; href: string; testId: string }> = [
  { label: "Home", href: "/", testId: "nav-home" },
  { label: "About Us", href: "/about", testId: "nav-about" },
  { label: "Courses", href: "/courses", testId: "nav-courses" },
  { label: "Trainings", href: "/trainings", testId: "nav-trainings" },
  { label: "SGB & Co. Africa", href: "/sgb-africa", testId: "nav-africa" },
  { label: "FAQs", href: "/faqs", testId: "nav-faqs" },
  { label: "Blog", href: "/blog", testId: "nav-blog" },
  { label: "Testimonials", href: "/testimonials", testId: "nav-testimonials" },
  { label: "Students", href: "/students", testId: "nav-students" },
  { label: "Contact", href: "/contact", testId: "nav-contact" },
];

export function SiteHeader() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50" data-testid="site-header">
      <div className="bg-gradient-to-r from-primary to-accent text-white">
        <div className="container-pro py-2">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 text-[12px]">
              <div className="inline-flex items-center gap-2 opacity-90" data-testid="topbar-phone">
                <Phone className="h-3.5 w-3.5" />
                <span className="font-medium">+254 (0) 700 000 000</span>
              </div>
              <div className="hidden sm:inline-flex items-center gap-2 opacity-90" data-testid="topbar-email">
                <Mail className="h-3.5 w-3.5" />
                <span className="font-medium">admissions@sgb.ac.ke</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="text-[12px] font-semibold opacity-95 hover:opacity-100 transition"
                data-testid="topbar-login"
              >
                Login
              </Link>
              <span className="opacity-60">•</span>
              <Link
                href="/register"
                className="text-[12px] font-semibold opacity-95 hover:opacity-100 transition"
                data-testid="topbar-register"
              >
                Register
              </Link>
              <span className="hidden sm:inline opacity-60">|</span>
              <Link
                href="/admin"
                className="hidden sm:inline text-[12px] font-semibold opacity-95 hover:opacity-100 transition"
                data-testid="topbar-admin"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-background/85 backdrop-blur-xl border-b border-border/70">
        <div className="container-pro py-3">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="shrink-0" data-testid="logo-link">
              <BrandMark />
            </Link>

            <nav className="hidden lg:flex items-center gap-1" data-testid="desktop-nav">
              {navItems.map((item) => {
                const active = item.href === "/" ? location === "/" : location.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-testid={item.testId}
                    className={cn(
                      "px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200",
                      "hover:bg-muted/70 hover:text-foreground",
                      active ? "bg-muted text-foreground shadow-sm" : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />

              <Button
                asChild
                className={cn(
                  "hidden md:inline-flex rounded-xl px-4",
                  "bg-gradient-to-r from-primary to-accent text-primary-foreground",
                  "shadow-lg shadow-primary/15 hover:shadow-xl hover:shadow-primary/20",
                  "transition-all duration-200 ease-out",
                )}
                data-testid="header-apply"
              >
                <Link href="/register">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="lg:hidden rounded-xl border-border/70 bg-card/60 hover:bg-card shadow-sm hover:shadow-md transition-all duration-200"
                    data-testid="mobile-menu-button"
                    aria-label="Open menu"
                  >
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[92vw] sm:w-[420px]">
                  <SheetHeader>
                    <SheetTitle className="font-display">Explore</SheetTitle>
                  </SheetHeader>

                  <div className="mt-6 grid gap-2" data-testid="mobile-nav">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        data-testid={`${item.testId}-mobile`}
                        className={cn(
                          "rounded-xl px-4 py-3 text-sm font-semibold",
                          "bg-muted/40 hover:bg-muted transition",
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}

                    <div className="mt-2 grid gap-2">
                      <Button
                        asChild
                        className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/15 hover:shadow-xl transition-all"
                        data-testid="mobile-apply"
                      >
                        <Link href="/register">Apply Now</Link>
                      </Button>
                      <div className="grid grid-cols-2 gap-2">
                        <Button asChild variant="outline" className="rounded-xl" data-testid="mobile-login">
                          <Link href="/login">Login</Link>
                        </Button>
                        <Button asChild variant="outline" className="rounded-xl" data-testid="mobile-register">
                          <Link href="/register">Register</Link>
                        </Button>
                      </div>
                      <Button asChild variant="secondary" className="rounded-xl" data-testid="mobile-admin">
                        <Link href="/admin">Admin</Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
