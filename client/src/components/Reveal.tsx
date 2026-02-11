import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  delayMs?: number;
  once?: boolean;
  "data-testid"?: string;
};

export function Reveal({
  children,
  className,
  as = "div",
  delayMs = 0,
  once = true,
  "data-testid": dataTestId,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const Tag = as as any;

  const style = useMemo(() => {
    const d = Math.max(0, delayMs);
    return { transitionDelay: `${d}ms` } as React.CSSProperties;
  }, [delayMs]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { root: null, threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [once]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      className={cn("reveal", inView && "is-inview", className)}
      style={style}
      data-testid={dataTestId}
    >
      {children}
    </Tag>
  );
}
