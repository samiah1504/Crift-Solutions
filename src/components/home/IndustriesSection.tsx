import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { listedIndustries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="bg-cream-dark/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Built for your industry"
          title="What kind of business do you run?"
          description="We build around the way your industry actually operates. Every card below opens a page written for that business — its real problems and the systems that solve them."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {listedIndustries.map((industry) => (
            <IndustryCard key={industry.slug} industry={industry} />
          ))}
          <Link
            href="/industries/other"
            className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-dustyblue/60 bg-dustyblue/5 p-8 text-center transition-colors hover:bg-dustyblue/10"
          >
            <h3 className="font-serif text-lg font-bold text-espresso">
              A different kind of business?
            </h3>
            <p className="mt-2 text-sm text-espresso/70">
              Even better. Show us how it works and we&apos;ll design around it.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-dustyblue-dark group-hover:text-espresso">
              Talk to Crift
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
