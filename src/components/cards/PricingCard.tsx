import { Check } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { cn } from "@/lib/utils";

export interface PricingTier {
  name: string;
  range: string;
  forWho: string;
  examples: string[];
  highlighted?: boolean;
}

export function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border p-6 shadow-card",
        tier.highlighted
          ? "border-mustard bg-espresso text-cream"
          : "border-taupe/30 bg-white/70"
      )}
    >
      <h3
        className={cn(
          "font-serif text-xl font-bold",
          tier.highlighted ? "text-cream" : "text-espresso"
        )}
      >
        {tier.name}
      </h3>
      <p
        className={cn(
          "mt-3 text-2xl font-bold tracking-tight",
          tier.highlighted ? "text-mustard" : "text-espresso"
        )}
      >
        {tier.range}
      </p>
      <p
        className={cn(
          "mt-2 text-sm leading-relaxed",
          tier.highlighted ? "text-cream/75" : "text-espresso/70"
        )}
      >
        {tier.forWho}
      </p>
      <ul className="mt-5 flex-1 space-y-2.5">
        {tier.examples.map((example) => (
          <li key={example} className="flex items-start gap-2 text-sm">
            <Check
              className={cn(
                "mt-0.5 h-4 w-4 shrink-0",
                tier.highlighted ? "text-mustard" : "text-dustyblue-dark"
              )}
              aria-hidden="true"
            />
            <span className={tier.highlighted ? "text-cream/85" : "text-espresso/75"}>
              {example}
            </span>
          </li>
        ))}
      </ul>
      <CTAButton
        href="/contact"
        variant={tier.highlighted ? "primary" : "dark"}
        className="mt-6 w-full"
      >
        Get a System Recommendation
      </CTAButton>
    </div>
  );
}
