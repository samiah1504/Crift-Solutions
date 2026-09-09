import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingCard } from "@/components/cards/PricingCard";
import { pricingDisclaimer, pricingTiers } from "@/data/pricing";

export function HomePricingSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Honest pricing"
        title="How much does a custom business system cost?"
        description="It depends on what you need. But you shouldn't have to book a meeting just to know whether we're within your budget."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {pricingTiers.map((tier) => (
          <PricingCard key={tier.name} tier={tier} />
        ))}
      </div>
      <p className="mx-auto mt-7 max-w-3xl text-center text-sm leading-relaxed text-espresso/60">
        {pricingDisclaimer}{" "}
        <Link href="/pricing" className="font-semibold text-dustyblue-dark underline hover:text-espresso">
          See the full pricing breakdown
        </Link>
        , including possible running costs we disclose upfront.
      </p>
    </section>
  );
}
