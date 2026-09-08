import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { listedIndustries } from "@/data/industries";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Industries We Build For — Business Systems by Sector",
  description:
    "Crift Solutions builds custom business systems for Nigerian schools, clinics, retail stores, fashion houses, real estate, logistics, restaurants, manufacturers and more — around how each industry actually operates.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-24 lg:px-8">
        <Breadcrumbs
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Industries", href: "/industries" },
          ]}
        />
        <div className="mt-10">
          <SectionHeading
            eyebrow="Industries"
            title="What kind of business do you run?"
            description="We build around the way your industry actually operates. Every page below speaks to the real daily problems of that business — and the systems that solve them."
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {listedIndustries.map((industry) => (
            <IndustryCard key={industry.slug} industry={industry} />
          ))}
          <Link
            href="/industries/other"
            className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-dustyblue/60 bg-dustyblue/5 p-8 text-center transition-colors hover:bg-dustyblue/10"
          >
            <h3 className="font-serif text-lg font-bold text-espresso">
              Something else entirely?
            </h3>
            <p className="mt-2 text-sm text-espresso/70">
              The more unusual your operation, the better custom systems fit.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-dustyblue-dark group-hover:text-espresso">
              Show us how your business works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <CTASection
        headline="Not sure which page describes you?"
        copy="It doesn't matter. Tell us what your business does and what's frustrating you — recommending the right systems is our job, not yours."
        primaryLabel="Tell Us Your Problem"
        secondaryLabel="See What We Can Build"
        secondaryHref="/solutions"
      />
    </>
  );
}
