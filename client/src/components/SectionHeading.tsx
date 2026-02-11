import { cn } from "@/lib/utils";

export function SectionHeading(props: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  "data-testid"?: string;
}) {
  const { eyebrow, title, description, align = "left", className, "data-testid": testId } = props;

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "",
        className,
      )}
      data-testid={testId}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.20em] text-accent/90" data-testid={`${testId}-eyebrow`}>
          <span className="h-[1px] w-6 bg-gradient-to-r from-accent to-primary opacity-80" />
          {eyebrow}
        </div>
      )}
      <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight" data-testid={`${testId}-title`}>
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed" data-testid={`${testId}-description`}>
          {description}
        </p>
      )}
    </div>
  );
}
