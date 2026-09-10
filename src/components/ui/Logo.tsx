import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Crift Solutions logo — real brand assets in /public/brand:
 *   logo-dark.png        full lockup, espresso wordmark (light backgrounds)
 *   logo-light.png       full lockup, cream wordmark (dark backgrounds)
 *   logo-icon.png        mark only, original colours (light backgrounds)
 *   logo-icon-light.png  mark only, cream C (dark backgrounds)
 * Source files are 847×323 (lockup) and 512×512 (marks).
 */

export function LogoMark({
  variant = "dark",
  className,
}: {
  /** "dark" = original espresso mark for light backgrounds; "light" = cream mark for dark backgrounds. */
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <Image
      src={variant === "dark" ? "/brand/logo-icon.png" : "/brand/logo-icon-light.png"}
      alt=""
      aria-hidden="true"
      width={512}
      height={512}
      className={cn("h-9 w-9 object-contain", className)}
    />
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
    <Image
      src={variant === "dark" ? "/brand/logo-dark.png" : "/brand/logo-light.png"}
      alt="Crift Solutions"
      width={847}
      height={323}
      priority
      className={cn("h-11 w-auto", className)}
    />
  );
}
