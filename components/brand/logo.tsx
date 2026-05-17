import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark";
  showText?: boolean;
}

export function Logo({
  className,
  variant = "light",
  showText = true,
}: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sendura-blue to-sendura-cyan shadow-[0_4px_14px_-4px_rgba(37,99,235,0.6)]">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12c0-4.97 4.03-9 9-9 3.7 0 6.88 2.24 8.25 5.43" />
          <path d="M21 12c0 4.97-4.03 9-9 9-3.7 0-6.88-2.24-8.25-5.43" />
          <path d="M9 10h6" />
          <path d="M9 14h6" />
        </svg>
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-sendura-cyan ring-2 ring-white/40" />
      </span>
      {showText && (
        <span
          className={cn(
            "flex flex-col leading-none",
            variant === "dark" ? "text-white" : "text-sendura-ink",
          )}
        >
          <span className="text-[15px] font-bold tracking-tight">
            Sendura <span className="text-sendura-blue">Checkout</span>
          </span>
          <span
            className={cn(
              "mt-1 text-[10px] font-medium uppercase tracking-[0.16em]",
              variant === "dark" ? "text-cyan-300/80" : "text-slate-400",
            )}
          >
            Smart routing
          </span>
        </span>
      )}
    </div>
  );
}
