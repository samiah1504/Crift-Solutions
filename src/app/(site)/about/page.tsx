import type { Metadata } from "next";
import { Compass, Eye, Handshake, Layers } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About Crift Solutions — Business Systems. Real Progress.",
  description:
    "Crift Solutions is a custom business systems agency for Nigerian businesses that have outgrown spreadsheets, WhatsApp and manual processes. We turn the way your business works into software.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Compass,
    name: "We start from your operation, not from software",
    text: "Before anything is proposed, we learn how your business actually runs — from the owner's view and from the desk where the daily work happens. The system is designed around that reality.",
  },
  {
    icon: Layers,
    name: "Start small is real advice, not a sales line",
    text: "We would rather build you the right ₦500K tool than the wrong ₦5M platform. Everything we build is modular, so today's focused tool becomes tomorrow's connected system.",
  },
  {
    icon: Eye,
    name: "Honesty about what not to build",
    text: "Some processes don't need software. Some needs are served by tools that already exist. When that's true, we say so — a recommendation you can trust is worth more than a bigger invoice.",
  },
  {
    icon: Handshake,
    name: "Implementation is part of the job",
    text: "Software that isn't adopted is waste. Training, data migration and phased rollout are part of every project — we're done when your team is using it, not when the code is finished.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          crumbs={[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]}
        />
        <div className="mx-auto mt-10 max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-dustyblue-dark">
            About Crift Solutions
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-espresso md:text-5xl">
            Your business is unique. Your software should be too.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-espresso/75">
            Crift Solutions is a custom business systems agency. We build the
            internal software that runs businesses — inventory, staff, invoicing,
            customer portals, dashboards and complete management platforms — for
            Nigerian businesses that have outgrown spreadsheets, WhatsApp, paper
            records and disconnected apps.
          </p>
        </div>
      </section>

      <section className="bg-espresso">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
          <p className="font-serif text-2xl leading-relaxed text-cream md:text-3xl">
            &ldquo;You don&apos;t need to know what to build.
            <br />
            <span className="text-mustard">
              You just need to show us how your business works.
            </span>
            &rdquo;
          </p>
          <p className="mt-6 text-sm uppercase tracking-[0.25em] text-taupe">
            The idea behind everything we do
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="How we work"
          title="The principles behind every Crift system"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {principles.map((principle) => (
            <div
              key={principle.name}
              className="rounded-xl border border-taupe/30 bg-white/70 p-6 shadow-card md:p-8"
            >
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-mustard/20 text-mustard-dark">
                <principle.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-xl font-bold text-espresso">{principle.name}</h2>
              <p className="mt-2 leading-relaxed text-espresso/70">{principle.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream-dark/60">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
          <SectionHeading
            eyebrow="Who we serve"
            title="Built for businesses that run on real operations"
          />
          <p className="text-lg leading-relaxed text-espresso/75">
            Schools chasing fees. Stores losing stock. Fashion houses juggling
            orders. Clinics drowning in folders. Builders managing distant sites.
            Operators moving hundreds of pilgrims. If your business has real
            operations — people, stock, money, customers, deadlines — we speak
            your language, and we build your system.
          </p>
        </div>
      </section>

      <CTASection
        headline="Let's talk about how your business works."
        copy="No jargon, no obligation. Describe your operation and your biggest frustration — we'll tell you what we'd build first, and what it would roughly cost."
        primaryLabel="Talk to Crift"
        secondaryLabel="Explore Industries"
        secondaryHref="/industries"
      />
    </>
  );
}
