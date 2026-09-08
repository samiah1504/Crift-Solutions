import { cn } from "@/lib/utils";

/**
 * Crift Solutions logo.
 *
 * Rendered as inline SVG so it stays crisp at any size and adapts to light
 * and dark sections. To swap in the final brand assets, either update the
 * <LogoMark> paths below or replace this component's output with
 * next/image references to /brand/logo-light.svg and /brand/logo-dark.svg
 * (placeholder files are provided in /public/brand).
 */

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-9 w-9", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="48" height="48" rx="11" fill="#211A18" />
      <rect x="12" y="11" width="8" height="26" rx="4" fill="#F5F0EA" />
      <rect x="15" y="11" width="21" height="8" rx="4" fill="#D5A928" />
      <rect x="15" y="29" width="21" height="8" rx="4" fill="#718A96" />
      <circle cx="33" cy="24" r="3" fill="#D5A928" />
    </svg>
  );
}

export function Logo({
  variant = "dark",
  className,
}: {
  /** "dark" = espresso wordmark for light backgrounds; "light" = cream wordmark for dark backgrounds. */
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-lg font-bold tracking-wide",
            variant === "dark" ? "text-espresso" : "text-cream"
          )}
        >
          CRIFT
        </span>
        <span
          className={cn(
            "text-[0.6rem] font-semibold tracking-[0.28em]",
            variant === "dark" ? "text-dustyblue-dark" : "text-taupe"
          )}
        >
          SOLUTIONS
        </span>
      </span>
    </span>
  );
}
