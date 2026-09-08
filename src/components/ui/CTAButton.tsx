import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "dark" | "outline-light";

const styles: Record<Variant, string> = {
  primary:
    "bg-mustard text-espresso hover:bg-mustard-light active:bg-mustard-dark",
  secondary:
    "bg-dustyblue text-cream hover:bg-dustyblue-dark",
  dark: "bg-espresso text-cream hover:bg-espresso-light",
  "outline-light":
    "border border-cream/50 text-cream hover:bg-cream/10",
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors",
        size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm",
        styles[variant],
        className
      )}
    >
      {children}
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
