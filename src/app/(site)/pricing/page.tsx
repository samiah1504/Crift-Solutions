import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PricingCard } from "@/components/cards/PricingCard";
import { CTASection } from "@/components/sections/CTASection";
import { FAQ } from "@/components/ui/FAQ";
import { PricingViewTracker } from "@/components/analytics/PricingViewTracker";
import { pricingDisclaimer, pricingTiers } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing — How Much Custom Business Software Costs in Nigeria",
  description:
    "Transparent, indicative pricing for custom business systems in Nigeria: focused tools from ₦500K, core systems from ₦1.5M, complete business platforms from ₦5M. No hidden costs — additional expenses explained upfront.",
  alternates: { canonical: "/pricing" },
};

const additionalCosts = [
  {
    name: "Hosting",
    detail:
      "Your system runs on cloud infrastructure with a monthly or annual cost, typically modest and sized to your usage.",
  },
  {
    name: "Third-party integrations",
    detail:
      "Connecting to external software may involve licensing or setup costs on the other side.",
  },
  {
    name: "SMS / WhatsApp messaging",
    detail:
      "Automated reminders and notifications are billed per message by the messaging providers.",
  },
  {
    name: "Payment gateway fees",
    detail:
      "Online payments attract the gateway's transaction fees (e.g. a percentage per transaction).",
  },
  {
    name: "Google / Meta API costs",
    detail:
      "Some advanced features (e.g. maps, advertising APIs) carry usage-based costs from those platforms.",
  },
  {
    name: "Special hardware",
    detail:
      "Barcode scanners, receipt printers or biometric devices, where your workflow needs them.",
  },
  {
    name: "Ongoing support",
    detail:
      "After handover, support and improvement plans are available — scoped and priced separately, never forced.",
  },
];

const pricingFaqs = [
  {
    question: "Why ranges instead of exact prices?",
    answer:
      "Because two 'inventory systems' can differ tenfold in scope: users, branches, integrations, approval flows and reporting all move the effort. We give you an exact, fixed quotation after understanding your workflow — the ranges exist so you know what to expect before that conversation.",
  },
  {
    question: "Do I pay everything upfront?",
    answer:
      "No. Projects are typically split into milestone payments tied to delivered, working stages — you see progress before each payment.",
  },
  {
    question: "What if my budget only covers part of what I need?",
    answer:
      "That's the normal case, and it's why we build modularly. We'll recommend the highest-impact starting point within your budget, and the system grows module by module from there.",
  },
  {
    question: "Is there a monthly fee?",
    answer:
      "The build is a one-time project cost. Ongoing costs are limited to hosting, any per-message or gateway fees, and an optional support plan — all explained transparently before you commit.",
  },
  {
    question: "Why not just buy off-the-shelf software?",
    answer:
      "Sometimes you should — and if an existing tool genuinely fits your workflow, we'll tell you so. Custom pays off when your process doesn't fit the templates, when you're juggling several disconnected apps, or when the software must match how your business actually runs.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PricingViewTracker />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-20 lg:px-8">
        <Breadcrumbs
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Pricing", href: "/pricing" },
          ]}
        />
        <div className="mt-10">
          <SectionHeading
            eyebrow="Pricing philosophy"
            title="We don't charge you for features you don't need."
            description="Every system is scoped to your actual operation. These indicative ranges exist so you can plan — most websites in this industry hide them; we'd rather you arrive informed."
          />
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pricingTiers.map((tier) => (
            <PricingCard key={tier.name} tier={tier} />
          ))}
        </div>
        <p className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-lg border border-dustyblue/40 bg-dustyblue/10 p-4 text-sm leading-relaxed text-espresso/75">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-dustyblue-dark" aria-hidden="true" />
          {pricingDisclaimer}
        </p>
      </section>

      <section className="bg-espresso">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="No surprises"
            title="Possible additional costs — stated upfront"
            description="Depending on what your system does, some running costs exist outside the build price. We list them here because you should hear them from us first."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {additionalCosts.map((cost) => (
              <div key={cost.name} className="rounded-lg border border-cream/12 bg-cream/5 p-4">
                <h3 className="font-semibold text-cream">{cost.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/65">{cost.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading eyebrow="Pricing questions" title="Frequently asked questions" />
        <FAQ items={pricingFaqs} />
      </section>

      <CTASection
        headline="Want a real number instead of a range?"
        copy="Tell us how your business works and what's frustrating you. We'll recommend what to build, in what order, with a clear quotation — no obligation."
        primaryLabel="Get a System Recommendation"
        secondaryLabel="How We Work"
        secondaryHref="/how-it-works"
      />
    </>
  );
}
