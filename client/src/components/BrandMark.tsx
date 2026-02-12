import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string; compact?: boolean }) {
  const isWhite = className?.includes("text-white");

  return (
    <div className={cn("flex items-center gap-3", className)} data-testid="brand-mark">
      <div className="relative flex items-center gap-2">
        {/* Official Sycamore Symbol */}
        <div className="relative h-12 w-12 shrink-0">
          <img
            src="/sycamore-symbol.png"
            alt="Sycamore Symbol"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex flex-col leading-none py-1">
          <div className={cn("font-display text-2xl font-bold tracking-tighter uppercase", isWhite ? "text-white" : "text-[#05553F]")}>
            SYCAMORE
          </div>
          {/* Red brand underline line */}
          <div className="h-1 w-full bg-[#FD002A] my-0.5" />
          <div className={cn("text-[10px] font-bold uppercase tracking-[0.1em] mt-0.5", isWhite ? "text-white/80" : "text-[#F0C315]")}>
            DEVELOPMENT INSTITUTE
          </div>
        </div>
      </div>
    </div>
  );
}
