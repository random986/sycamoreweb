import { cn } from "@/lib/utils";

export function BrandMark({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3", className)} data-testid="brand-mark">
      <div
        className={cn(
          "relative grid place-items-center rounded-2xl",
          "h-10 w-10",
          "bg-gradient-to-br from-primary to-accent",
          "shadow-lg shadow-primary/20",
        )}
        aria-hidden
      >
        <div className="absolute inset-0 rounded-2xl opacity-70 grain" />
        <svg width="18" height="18" viewBox="0 0 24 24" className="relative text-white">
          <path
            fill="currentColor"
            d="M12 2l9 5v6c0 5-3.8 9.6-9 10c-5.2-.4-9-5-9-10V7l9-5Zm0 3.2L6 8v5c0 3.7 2.5 7 6 7.6c3.5-.6 6-3.9 6-7.6V8l-6-2.8ZM8.8 11.2h6.4v1.8H8.8v-1.8Zm0 3.2h6.4v1.8H8.8v-1.8Z"
          />
        </svg>
      </div>

      <div className="leading-tight">
        <div className="font-display text-[13px] sm:text-sm font-extrabold tracking-tight">
          SGB Institute
        </div>
        {!compact && (
          <div className="text-xs text-muted-foreground">
            Professional Education • Kenya
          </div>
        )}
      </div>
    </div>
  );
}
