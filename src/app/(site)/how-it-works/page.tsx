import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { FAQ } from "@/components/ui/FAQ";

export const metadata: Metadata = {
  title: "How It Works — From Your Workflow to Working Software",
  description:
    "How Crift Solutions builds custom business systems: discovery, process mapping, system planning, design, development, testing, implementation, training and support. You don't need a technical specification to start.",
  alternates: { canonical: "/how-it-works" },
};

const phases = [
  {
    n: "01",
    name: "Discovery",
    text: "We sit with you — and the people who do the daily work — to understand how your business actually runs: what comes in, what goes out, who does what, and where things go wrong.",
    outcome: "We understand your operation in your own words.",
  },
  {
    n: "02",
    name: "Process Mapping",
    text: "We map your workflows end to end: how an order, a payment, a student or a project moves through your business. Bottlenecks, repetitive work and control gaps become visible on paper.",
    outcome: "A clear picture of how work and information flow today.",
  },
  {
    n: "03",
    name: "System Planning",
    text: "We recommend what should be built, in what order — and just as importantly, what shouldn't be built yet. You get a phased plan with indicative costs, sized to your budget.",
    outcome: "A build plan you can start small with.",
  },
  {
    n: "04",
    name: "UI/UX Design",
    text: "We design the screens your team will actually use, around their real tasks. You see and react to the system before a line of production code is written.",
    outcome: "Screen designs approved by you.",
  },
  {
    n: "05",
    name: "Development",
    text: "We build the system in stages, sharing progress as we go. You're never wondering what's happening behind the curtain.",
    outcome: "Working software, delivered in visible increments.",
  },
  {
    n: "06",
    name: "Testing",
    text: "We test with realistic data and real scenarios from your business — including the messy ones — before your team ever depends on it.",
    outcome: "A system verified against your actual cases.",
  },
  {
    n: "07",
    name: "Implementation",
    text: "We migrate your existing records where needed, configure the system for your structure, and roll it out in a way that doesn't disrupt daily operations.",
    outcome: "The system live, with your data in it.",
  },
  {
    n: "08",
    name: "Training",
    text: "We train your staff on their parts of the system — the bursar on fees, the storekeeper on stock, management on dashboards — until they're comfortable.",
    outcome: "A team that actually uses the system.",
  },
  {
    n: "09",
    name: "Support",
    text: "Businesses evolve, and systems should evolve with them. We remain available for support, adjustments and new modules as your operation grows.",
    outcome: "A partner, not a handover-and-goodbye.",
  },
];

const faqs = [
  {
    question: "Do I need to prepare a technical specification?",
    answer:
      "No — and please don't. Describing your business in software terms is our job. Come with your frustrations, your current process, and your goals. We translate.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A focused tool typically takes several weeks. Larger systems are delivered in phases so you start using the first modules early rather than waiting months for everything.",
  },
  {
    question: "How involved do I need to be?",
    answer:
      "Most involved at the start (discovery and mapping) and at review points. We structure the process so busy owners can participate without abandoning their business.",
  },
  {
    question: "What happens to our existing data?",
    answer:
      "Where records exist — spreadsheets, old software, even structured paper records — we migrate the important data during implementation so you don't start empty.",
  },
  {
    question: "What if my team resists the change?",
    answer:
      "Adoption is designed in, not hoped for: we build around your team's real tasks, train each role on their part, and phase the rollout. Systems fail when they're imposed; ours are implemented.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          crumbs={[
            { name: "Home", href: "/" },
            { name: "How It Works", href: "/how-it-works" },
          ]}
        />
        <div className="mt-10">
          <SectionHeading
            eyebrow="Our process"
            title="You don't need to come to us with a technical specification."
            description="You just need to show us how your business works. Here is exactly what happens from that first conversation to a system your team uses every day."
          />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <ol className="space-y-5">
          {phases.map((phase, i) => (
            <Reveal key={phase.n} delay={Math.min(i * 40, 160)}>
              <li className="grid gap-4 rounded-xl border border-taupe/30 bg-white/70 p-6 shadow-card sm:grid-cols-[auto_1fr] md:p-8">
                <span className="font-serif text-3xl font-bold text-mustard-dark sm:w-16">
                  {phase.n}
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-espresso">{phase.name}</h2>
                  <p className="mt-2 leading-relaxed text-espresso/75">{phase.text}</p>
                  <p className="mt-3 inline-block rounded-full bg-dustyblue/15 px-3 py-1 text-xs font-semibold text-dustyblue-dark">
                    Outcome: {phase.outcome}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-cream-dark/60">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <SectionHeading eyebrow="Process questions" title="Frequently asked questions" />
          <FAQ items={faqs} />
        </div>
      </section>

      <CTASection
        headline="The first step is a conversation, not a contract."
        copy="Tell us what's frustrating you about how your business runs today. We'll tell you honestly what's worth building — and what isn't."
        primaryLabel="Book a Consultation"
        secondaryLabel="See Indicative Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
