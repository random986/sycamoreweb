import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HomeContentResponse } from "@shared/routes";

/**
 * We do NOT hotlink images. This maps backend imageKey -> local bundled assets.
 * If backend keys differ, we fall back to a tasteful abstract texture.
 */
import heroIct from "@/assets/images/hero-ict.png";
import heroBusiness from "@/assets/images/hero-business.png";
import heroAccounting from "@/assets/images/hero-accounting.png";
import heroSocial from "@/assets/images/hero-social.png";
import textureWave from "@/assets/images/texture-wave.png";

const imageMap: Record<string, string> = {
  "hero-ict": heroIct,
  "hero-business": heroBusiness,
  "hero-accounting": heroAccounting,
  "hero-social": heroSocial,
};

function pickHeroImage(key: string) {
  return imageMap[key] ?? textureWave;
}

export function HeroSlider({ data }: { data: HomeContentResponse }) {
  const slides = useMemo(() => [
    {
      id: "1",
      title: "INTAKE ONGOING",
      subtitle: "School of Business",
      eyebrow: "School of Business",
      description: "Equip yourself with the skills and knowledge needed to excel in today's dynamic business environment.",
      ctaLabel: "Register Now",
      ctaHref: "/register",
      imageKey: "hero-business"
    },
    {
      id: "2",
      title: "Future Proof Your Career",
      subtitle: "School of ICT",
      eyebrow: "School of ICT",
      description: "Dive into the world of technology and innovation. Shape the future with cutting-edge skills.",
      ctaLabel: "Enroll Now",
      ctaHref: "/enroll",
      imageKey: "hero-ict"
    },
    {
      id: "3",
      title: "EXPLORE YOUR PASSION",
      subtitle: "School of Social Sciences",
      eyebrow: "School of Social Sciences",
      description: "Understand society and human behavior to make a meaningful impact in the world.",
      ctaLabel: "Learn More",
      ctaHref: "/about",
      imageKey: "hero-social"
    },
    {
      id: "4",
      title: "Global Reporting Initiative",
      subtitle: "GRI Training Program",
      eyebrow: "GRI Training Program",
      description: "Enhance your sustainability reporting skills with our comprehensive GRI Training Program.",
      ctaLabel: "Join Now",
      ctaHref: "/gri",
      imageKey: "hero-accounting"
    },
    {
      id: "5",
      title: "NITA TRAINING PROGRAM",
      subtitle: "Develop Your Workforce",
      eyebrow: "Develop Your Workforce",
      description: "Offer high-quality training to employees to upgrade and develop their skill sets with our NITA accredited programs.",
      ctaLabel: "Learn More",
      ctaHref: "/nita",
      imageKey: "hero-business"
    }
  ], []);

  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const go = (next: number) => {
    if (slides.length === 0) return;
    setIndex((prev) => {
      const n = (next + slides.length) % slides.length;
      return n;
    });
  };

  useEffect(() => {
    if (slides.length <= 1) return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => go(index + 1), 7000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [index, slides.length]);

  if (slides.length === 0) return null;

  return (
    <section className="relative w-full h-[620px] lg:h-[750px] overflow-hidden bg-black" data-testid="hero">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            i === index ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          {/* Background Image */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={pickHeroImage(slide.imageKey ?? "")}
              alt={slide.title}
              className="w-full h-full object-cover scale-105 animate-slow-zoom"
            />
          </div>

          {/* New Green Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#05553F] via-[#05553F]/60 to-transparent" />

          {/* Content Overlay */}
          <div className="absolute inset-0 flex items-center">
            <div className="container-pro w-full">
              <div className="max-w-2xl text-white">
                <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-left-8 duration-700">
                  <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded text-[11px] font-semibold uppercase tracking-[0.2em] mb-2 self-start">
                    {slide.eyebrow}
                  </div>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold uppercase tracking-tighter leading-[0.9] mb-4">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-white/90 max-w-xl font-medium leading-relaxed mb-8">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button
                      asChild
                      size="lg"
                      className="bg-white text-[#05553F] hover:bg-white/90 font-medium uppercase tracking-tight h-14 px-10 rounded-full shadow-xl text-[15px]"
                    >
                      <Link href={slide.ctaHref}>{slide.ctaLabel}</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="border-white text-white hover:bg-white/10 font-medium uppercase tracking-tight h-14 px-8 rounded-full backdrop-blur-sm text-[15px]"
                    >
                      <Link href="/courses">View Our Courses</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => go(index - 1)}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white flex items-center justify-center transition-all z-20 group border border-white/20"
          >
            <ChevronLeft className="w-6 h-6 group-hover:scale-110" />
          </button>
          <button
            onClick={() => go(index + 1)}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white flex items-center justify-center transition-all z-20 group border border-white/20"
          >
            <ChevronRight className="w-6 h-6 group-hover:scale-110" />
          </button>
        </>
      )}

      {/* Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300",
                i === index ? "bg-white w-10" : "bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
