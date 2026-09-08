import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Plus, X } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { PricingCard } from "@/components/cards/PricingCard";
import { DashboardMockup } from "@/components/mockups/DashboardMockup";
import { CTASection } from "@/components/sections/CTASection";
import { WhatsAppInlineButton } from "@/components/WhatsAppButton";
import { getSolution, homepageSolutionSlugs } from "@/data/solutions";
import { listedIndustries } from "@/data/industries";
import { pricingDisclaimer, pricingTiers } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Crift Solutions — Custom Business Systems in Nigeria",
  description:
    "Your business has outgrown spreadsheets. Crift Solutions builds custom business systems around your actual operations — inventory, staff, invoicing, portals and complete platforms. From focused ₦500K tools to complete business systems.",
  alternates: { canonical: "/" },
};

const processSteps = [
  { n: "01", name: "Understand", text: "We learn how your business currently works." },
  { n: "02", name: "Map", text: "We identify bottlenecks, repetitive work and control gaps." },
  { n: "03", name: "Recommend", text: "We tell you what should be built — and what doesn't need to be." },
  { n: "04", name: "Design", text: "We turn the workflow into a clear system." },
  { n: "05", name: "Build", text: "We develop and test the system." },
  { n: "06", name: "Implement", text: "We help your team adopt it." },
  { n: "07", name: "Support", text: "We remain available as your business evolves." },
];

const oldWay = [
  "WhatsApp chats as the business record",
  "Excel sheets that disagree with each other",
  "Paper records and receipt books",
  "Multiple disconnected apps",
  "Manual calculations and reconciliation",
  "Scattered information across phones",
  "Staff asking management for information",
  "Owner constantly following up on everything",
];

const criftWay = [
  "One connected system",
  "Clear responsibilities for every task",
  "Centralised, searchable records",
  "Automated workflows and reminders",
  "Real-time visibility from anywhere",
  "Reports generated automatically",
  "Accountability built into daily work",
  "Better control without micromanaging",
];

const buildUpModules = ["Inventory", "Staff", "Invoicing", "Accounting", "CRM", "Reports"];

export default function HomePage() {
  const homeSolutions = homepageSolutionSlugs
    .map(getSolution)
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 md:pb-24 md:pt-20 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-4 inline-block rounded-full border border-dustyblue/40 bg-dustyblue/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-dustyblue-dark">
              Business Systems. Real Progress.
            </p>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Your business has outgrown spreadsheets.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-espresso/75">
              We turn the way your business works into software. Custom business
              systems built around your actual operations — from one simple tool
              to a complete platform for running your business.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/contact" size="lg" withArrow>
                Tell Us What You Need
              </CTAButton>
              <CTAButton href="/solutions" variant="dark" size="lg">
                Explore What We Can Build
              </CTAButton>
            </div>
            <p className="mt-4 text-sm text-espresso/55">
              From focused ₦500K systems to complete business platforms.
            </p>
          </div>
          <Reveal>
            <DashboardMockup
              title="Your Business — Live Overview"
              stats={[
                { label: "Sales this week", value: "₦4.2M", tone: "accent" },
                { label: "Outstanding invoices", value: "₦910K", tone: "warn" },
                { label: "Stock items low", value: "7", tone: "warn" },
                { label: "Staff present today", value: "18 / 20" },
                { label: "Orders in progress", value: "23" },
                { label: "Tasks completed", value: "41" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* ============ YOU DON'T NEED TO KNOW ============ */}
      <section className="bg-espresso">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="Start from the problem, not the software"
            title="You don't need to know what software you need."
          />
          <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
            {[
              "Maybe you only need a better way to track stock.",
              "Maybe you need a system for school fees.",
              "Maybe your staff need an app.",
              "Maybe your clients need a portal.",
            ].map((line, i) => (
              <Reveal key={line} delay={i * 80}>
                <p className="rounded-lg border border-cream/15 bg-cream/5 px-5 py-4 text-cream/85">
                  {line}
                </p>
              </Reveal>
            ))}
            <Reveal delay={320} className="sm:col-span-2">
              <p className="rounded-lg border border-mustard/50 bg-mustard/10 px-5 py-4 text-center font-medium text-mustard">
                Maybe your entire operation needs to work from one connected system.
              </p>
            </Reveal>
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-lg leading-relaxed text-cream/80">
            We study how your business currently works and help you decide what
            should be <strong className="text-cream">automated</strong>,{" "}
            <strong className="text-cream">tracked</strong>,{" "}
            <strong className="text-cream">controlled</strong> and{" "}
            <strong className="text-cream">connected</strong>.
          </p>
          <div className="mt-8 text-center">
            <CTAButton href="/contact" size="lg" withArrow>
              Tell Us How Your Business Works
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ============ WHAT CAN WE BUILD ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="What we build"
          title="Wait — you can build that for my business?"
          description="Yes. Every system below answers a problem business owners deal with daily. Buy one, combine a few, or grow into a complete platform."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeSolutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </section>

      {/* ============ START WITH ONE PROBLEM ============ */}
      <section className="bg-cream-dark/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <SectionHeading
            eyebrow="Grow module by module"
            title="You don't have to build everything at once."
            description="A complete business system can be built gradually. Start with the process causing you the biggest problem, then add more modules as your business grows — every piece connects."
          />
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
              {buildUpModules.map((moduleName, i) => (
                <span key={moduleName} className="flex items-center gap-2 md:gap-3">
                  <span className="rounded-lg border border-taupe/40 bg-white/80 px-4 py-2.5 font-semibold text-espresso shadow-card">
                    {moduleName}
                  </span>
                  {i < buildUpModules.length - 1 && (
                    <Plus className="h-4 w-4 text-dustyblue-dark" aria-hidden="true" />
                  )}
                </span>
              ))}
              <span className="flex items-center gap-2 md:gap-3">
                <span className="px-1 font-serif text-2xl text-espresso" aria-hidden="true">
                  =
                </span>
                <span className="rounded-lg bg-espresso px-5 py-2.5 font-semibold text-mustard shadow-card">
                  Complete Business System
                </span>
              </span>
            </div>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 text-center sm:grid-cols-4">
            {["Start with one system", "Add another", "Connect them", "Build the platform"].map(
              (step, i) => (
                <div key={step} className="flex items-center justify-center gap-2 text-sm font-medium text-espresso/70">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mustard text-xs font-bold text-espresso">
                    {i + 1}
                  </span>
                  {step}
                </div>
              )
            )}
          </div>
          <div className="mt-10 text-center">
            <CTAButton href="/contact" size="lg" withArrow>
              Start With One Problem
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ============ INDUSTRIES ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Built for your industry"
          title="What kind of business do you run?"
          description="We build around the way your industry actually operates — not around generic software categories."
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
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="bg-espresso">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="Our process"
            title="From how you work today to a system that works for you"
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.n} delay={i * 60}>
                <li className="h-full rounded-xl border border-cream/12 bg-cream/5 p-5">
                  <p className="font-serif text-2xl font-bold text-mustard">{step.n}</p>
                  <h3 className="mt-2 font-semibold text-cream">{step.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/70">{step.text}</p>
                </li>
              </Reveal>
            ))}
            <li className="flex h-full items-center justify-center rounded-xl border border-mustard/40 bg-mustard/10 p-5 text-center">
              <Link
                href="/how-it-works"
                className="font-semibold text-mustard hover:underline"
              >
                See the full process →
              </Link>
            </li>
          </ol>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Indicative pricing"
          title="Honest ranges, before you even call us"
          description="We don't hide pricing behind a sales call. These ranges tell you what kind of investment to expect."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pricingTiers.map((tier) => (
            <PricingCard key={tier.name} tier={tier} />
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-espresso/60">
          {pricingDisclaimer}
        </p>
      </section>

      {/* ============ OLD WAY VS CRIFT WAY ============ */}
      <section className="bg-cream-dark/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <SectionHeading
            eyebrow="The difference"
            title="Same business. More control."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-taupe/40 bg-white/60 p-6 md:p-8">
                <h3 className="font-serif text-xl font-bold text-espresso/60">The old way</h3>
                <ul className="mt-5 space-y-3">
                  {oldWay.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-espresso/65 md:text-base">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-taupe" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-xl bg-espresso p-6 shadow-card-hover md:p-8">
                <h3 className="font-serif text-xl font-bold text-mustard">The Crift way</h3>
                <ul className="mt-5 space-y-3">
                  {criftWay.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-cream/85 md:text-base">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-mustard" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <div className="mt-8 text-center">
            <WhatsAppInlineButton
              message="Hello Crift, I want more control over how my business runs. Can we talk?"
              location="old_way_section"
              label="Talk to Crift on WhatsApp"
            />
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <CTASection
        headline="Tell us what's currently frustrating you."
        copy="You don't need to arrive with a technical specification. Tell us what you currently do manually, what keeps going wrong, or what you wish you could see from one dashboard."
        primaryLabel="Let's Figure It Out"
        primaryHref="/contact"
        secondaryLabel="Explore Industries"
        secondaryHref="/industries"
      />
    </>
  );
}
