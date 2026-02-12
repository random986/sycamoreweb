import { Link, useLocation } from "wouter";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Phone, Mail, Menu, ArrowRight, Facebook, Twitter, Linkedin, UserCircle, ChevronRight, ChevronDown } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const navItems: Array<{ label: string; href: string }> = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
];

const courseSchools = [
  {
    name: "School of accounting and finance",
    courses: [
      { label: "Certified Forensic Fraud Examiner (CFFE)", href: "/courses/cffe" },
      { label: "Certified Credit Professionals (CCP)", href: "/courses/ccp" },
      { label: "Certified Public Accountants (CPA)", href: "/courses/cpa" },
      { label: "Certified Investment and Financial Analysts (CIFA)", href: "/courses/cifa" },
      { label: "Chartered Institute for Securities and Investments (CISI)", href: "/courses/cisi" },
    ],
  },
  {
    name: "School of business",
    courses: [
      { label: "Certified Secretaries (CS)", href: "/courses/cs" },
      { label: "Certified Quality Professionals (CQP)", href: "/courses/cqp" },
      { label: "Diploma in Supply Chain Management (APS-K)", href: "/courses/aps-k" },
      { label: "Certified Procurement & Supply Professionals (CPSP-K)", href: "/courses/cpsp-k" },
      { label: "Certified Human Resource Professionals (CHRP)", href: "/courses/chrp" },
      { label: "Diploma in Business Management", href: "/courses/dbm" },
      { label: "Diploma in Accountancy", href: "/courses/da" },
      { label: "Diploma in Supply Chain Management", href: "/courses/dscm" },
      { label: "Certificate in Business Management", href: "/courses/cbm" },
    ],
  },
  {
    name: "School of social sciences",
    courses: [
      { label: "Diploma in Corporate Governance (DCG)", href: "/courses/corporate-governance" },
      { label: "Diploma in Counselling Psychology", href: "/courses/counseling-diploma" },
      { label: "Certificate in Counselling Psychology", href: "/courses/counseling-cert" },
    ],
  },
  {
    name: "School of ICT",
    courses: [
      { label: "Computing and ICT", href: "/courses" },
      { label: "3D Design", href: "/courses" },
    ],
  },
];

const trainingItems = [
  { label: "NITA Training", href: "/trainings/nita" },
  { label: "Global Reporting Initiative (GRI) Training", href: "/trainings/gri" },
  { label: "Center For Governance Studies And Training (CGST)", href: "/trainings/grc" },
];

export function SiteHeader() {
  const [location] = useLocation();
  const isHome = location === "/";
  const [scrolledState, setScrolledState] = useState(false);
  const scrolled = !isHome || scrolledState;

  useEffect(() => {
    const handleScroll = () => {
      setScrolledState(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [activeSchoolIdx, setActiveSchoolIdx] = useState<number | null>(null);
  const isCoursesActive = location.startsWith("/courses");
  const isTrainingsActive = location.startsWith("/trainings");

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-white shadow-xl" : "bg-transparent"
      )}
      data-testid="site-header"
    >
      {/* Top Bar */}
      <div
        className={cn(
          "transition-all duration-500 overflow-hidden",
          scrolled
            ? "bg-[#E0F3EE] py-2 h-auto opacity-100"
            : "bg-[#05553F]/5 h-12 py-3 opacity-100"
        )}
      >
        <div className="container-pro">
          <div
            className={cn(
              "flex items-center justify-between text-[13px] font-medium transition-colors whitespace-nowrap",
              scrolled ? "text-[#05553F]" : "text-white"
            )}
          >
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5">
                <span>Phone:</span>
                <span>+254 726 441370 | +254 722 977576</span>
              </div>
              <div className="hidden md:flex items-center gap-1.5">
                <span>Email:</span>
                <a href="mailto:Info@sycamoredevelopmentinstitute.org" className="hover:underline">Info@sycamoredevelopmentinstitute.org</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <a href="#" className="hover:opacity-80 transition">
                  <Facebook className={cn("h-3.5 w-3.5 transition-colors", scrolled ? "fill-[#05553F]" : "fill-white")} />
                </a>
                <a href="#" className="hover:opacity-80 transition">
                  <Twitter className={cn("h-3.5 w-3.5 transition-colors", scrolled ? "fill-[#05553F]" : "fill-white")} />
                </a>
                <a href="#" className="hover:opacity-80 transition">
                  <Linkedin className={cn("h-3.5 w-3.5 transition-colors", scrolled ? "fill-[#05553F]" : "fill-white")} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div
        className={cn(
          "transition-all duration-500",
          scrolled ? "py-2" : "py-3"
        )}
      >
        <div className="container-pro">
          <div className="flex items-center justify-between gap-8">
            <Link href="/" className="shrink-0">
              <BrandMark className={scrolled ? "" : "text-white"} />
            </Link>

            <div className="flex items-center gap-4 flex-1 justify-end">
              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-6">
                <Link
                  href="/"
                  className={cn(
                    "text-[13px] font-medium transition-colors",
                    scrolled
                      ? (location === "/" ? "text-[#FD002A]" : "text-[#05553F] hover:text-[#FD002A]")
                      : (location === "/" ? "text-[#D1D5DB]" : "text-white hover:text-[#D1D5DB]")
                  )}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className={cn(
                    "text-[13px] font-medium transition-colors",
                    scrolled
                      ? (location === "/about" ? "text-[#FD002A]" : "text-[#05553F] hover:text-[#FD002A]")
                      : (isHome
                        ? (location === "/about" ? "text-[#D1D5DB]" : "text-white hover:text-[#D1D5DB]")
                        : (location === "/about" ? "text-[#FD002A]" : "text-white hover:text-[#D1D5DB]"))
                  )}
                >
                  About Us
                </Link>

                {/* Courses Dropdown - Independent Menu for Alignment */}
                <NavigationMenu>
                  <NavigationMenuList>
                    <NavigationMenuItem>
                      <NavigationMenuTrigger
                        className={cn(
                          "h-auto px-3 py-2 text-[13px] font-medium transition-all bg-transparent border-none focus:bg-transparent data-[state=open]:!bg-transparent data-[state=open]:text-[#05553F] hover:bg-transparent",
                          scrolled
                            ? (isCoursesActive ? "text-[#FD002A]" : "text-[#05553F] hover:text-[#05553F]")
                            : (isHome
                              ? (isCoursesActive ? "text-gray-300" : "text-white hover:text-gray-300")
                              : (isCoursesActive ? "text-[#FD002A]" : "text-white hover:text-[#05553F]"))
                        )}
                      >
                        Courses
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="!bg-transparent border-none shadow-none">
                        <div className="flex gap-2 p-3 pt-6 !bg-transparent items-start" onMouseLeave={() => setActiveSchoolIdx(null)}>
                          {/* Card 1: Schools */}
                          <div className="w-[360px] bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden py-1 shrink-0">
                            {courseSchools.map((school, idx) => (
                              <div
                                key={school.name}
                                onMouseEnter={() => setActiveSchoolIdx(idx)}
                                className={cn(
                                  "px-6 py-4 text-[14px] font-medium transition-colors cursor-pointer !bg-transparent hover:!bg-transparent active:!bg-transparent focus:!bg-transparent border-b border-gray-100 last:border-none",
                                  activeSchoolIdx === idx
                                    ? "text-[#FD002A] font-bold bg-gray-50"
                                    : "text-[#05553F] hover:text-[#FD002A] hover:bg-gray-50"
                                )}
                              >
                                {school.name}
                              </div>
                            ))}
                          </div>

                          {/* Card 2: Courses (Only visible on selection) */}
                          {activeSchoolIdx !== null && (
                            <div
                              className="w-[500px] bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden py-1 animate-in fade-in duration-200"
                              style={{ transform: `translateY(${activeSchoolIdx * 54}px)` }}
                            >
                              {/* Title Removed as requested */}
                              <div>
                                {courseSchools[activeSchoolIdx].courses.map((course) => (
                                  <Link key={course.label} href={course.href}>
                                    <div
                                      className={cn(
                                        "px-6 py-4 text-[14px] font-medium cursor-pointer transition-colors !bg-transparent hover:!bg-transparent active:!bg-transparent focus:!bg-transparent border-b border-gray-100 last:border-none",
                                        "text-[#05553F] hover:text-[#FD002A] hover:bg-gray-50"
                                      )}
                                    >
                                      {course.label}
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>

                {/* Training Dropdown - Independent Menu for Alignment */}
                <NavigationMenu>
                  <NavigationMenuList>
                    <NavigationMenuItem>
                      <NavigationMenuTrigger
                        className={cn(
                          "h-auto px-3 py-2 text-[13px] font-medium transition-all bg-transparent border-none focus:bg-transparent data-[state=open]:!bg-transparent data-[state=open]:text-[#05553F] hover:bg-transparent",
                          scrolled
                            ? (isTrainingsActive ? "text-[#FD002A]" : "text-[#05553F] hover:text-[#05553F]")
                            : (isHome
                              ? (isTrainingsActive ? "text-gray-300" : "text-white hover:text-gray-300")
                              : (isTrainingsActive ? "text-[#FD002A]" : "text-white hover:text-[#05553F]"))
                        )}
                      >
                        Training
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="!bg-transparent border-none shadow-none right-0 left-auto">
                        <div className="p-3 pt-6 !bg-transparent">
                          <div className="w-[400px] bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden py-1">
                            {trainingItems.map((training) => (
                              <Link key={training.label} href={training.href}>
                                <div
                                  className={cn(
                                    "px-6 py-4 text-[14px] font-medium cursor-pointer transition-colors !bg-transparent hover:!bg-transparent active:!bg-transparent focus:!bg-transparent border-b border-gray-100 last:border-none",
                                    "text-[#05553F] hover:text-[#FD002A] hover:bg-gray-50"
                                  )}
                                >
                                  {training.label}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>

                {/* Restored Missing Links */}
                {[
                  { label: "Summit Africa", href: "https://www.summitafricaconsulting.co.ke/index.html", external: true },
                  { label: "FAQs", href: "/faqs" },
                  { label: "Blog", href: "/blog" },
                ].map((item) => (
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "text-[13px] font-medium transition-colors hover:text-[#05553F]",
                        scrolled
                          ? "text-[#05553F]"
                          : "text-white"
                      )}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        "text-[13px] font-medium transition-colors hover:text-[#05553F]",
                        scrolled
                          ? (location === item.href ? "text-[#FD002A]" : "text-[#05553F]")
                          : (location === item.href ? "text-[#FD002A]" : "text-white")
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                ))}

                {/* Students Dropdown */}
                <NavigationMenu>
                  <NavigationMenuList>
                    <NavigationMenuItem>
                      <NavigationMenuTrigger
                        className={cn(
                          "h-auto px-3 py-2 text-[13px] font-medium transition-all bg-transparent border-none focus:bg-transparent data-[state=open]:!bg-transparent data-[state=open]:text-[#05553F] hover:bg-transparent",
                          scrolled
                            ? "text-[#05553F] hover:text-[#05553F]"
                            : "text-white hover:text-[#05553F]"
                        )}
                      >
                        Students
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="!bg-transparent border-none shadow-none">
                        <div className="p-3 pt-6 !bg-transparent">
                          <div className="w-[300px] bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden py-1">
                            {[
                              { label: "Dashboard", href: "/dashboard" },
                              { label: "My Courses", href: "/my-courses" },
                              { label: "My Quiz Attempts", href: "/my-quiz-attempts" },
                              { label: "Complaint", href: "/complaint" },
                            ].map((studentItem) => (
                              <Link key={studentItem.label} href={studentItem.href}>
                                <div
                                  className={cn(
                                    "px-6 py-4 text-[14px] font-medium cursor-pointer transition-colors !bg-transparent hover:!bg-transparent active:!bg-transparent focus:!bg-transparent border-b border-gray-100 last:border-none",
                                    "text-[#05553F] hover:text-[#FD002A] hover:bg-gray-50"
                                  )}
                                >
                                  {studentItem.label}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>

                <Link
                  href="/contact"
                  className={cn(
                    "text-[13px] font-medium transition-colors hover:text-[#05553F]",
                    scrolled
                      ? (location === "/contact" ? "text-[#FD002A]" : "text-[#05553F]")
                      : (location === "/contact" ? "text-[#FD002A]" : "text-white")
                  )}
                >
                  Contact
                </Link>
              </div>

              {/* User Login & Mobile Menu */}
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "hidden lg:flex items-center gap-2 text-[13px] font-medium transition-all cursor-pointer whitespace-nowrap px-4 py-2",
                    scrolled
                      ? "text-[#05553F] hover:text-[#05553F]/80"
                      : (isHome ? "text-white hover:text-[#D1D5DB]" : "text-white hover:text-[#05553F]")
                  )}
                >
                  <UserCircle className="h-5 w-5" />
                  <div className="flex items-center gap-1.5">
                    <span className="hover:underline">Login</span>
                    <span className="opacity-40">|</span>
                    <span className="hover:underline">Register</span>
                  </div>
                </div>

                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="lg:hidden">
                      <Menu className={cn("h-6 w-6 transition-colors", scrolled ? "text-gray-700" : "text-white")} />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-[300px] sm:w-[400px] p-0 overflow-hidden flex flex-col">
                    <SheetHeader className="p-6 border-b border-gray-100">
                      <SheetTitle className="text-left"><BrandMark /></SheetTitle>
                    </SheetHeader>
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-2">
                      {/* Mobile Nav Links */}
                      {[...navItems, { label: "Courses", href: "/courses" }, { label: "Training", href: "/trainings" }, { label: "Summit Africa", href: "/summit-africa" }, { label: "FAQs", href: "/faqs" }, { label: "Blog", href: "/blog" }, { label: "Students", href: "/students" }, { label: "Contact", href: "/contact" }].map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className={cn(
                            "text-[18px] font-medium p-3 rounded-xl transition-all",
                            location === item.href ? "text-[#05553F]" : "text-gray-800 hover:text-[#05553F]"
                          )}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <div className="p-6 bg-gray-50 mt-auto">
                      <Button className="w-full bg-[#05553F] hover:bg-[#05553F]/90 text-white rounded-xl h-12 font-medium">
                        Login
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
