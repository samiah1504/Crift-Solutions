import { ArrowDown, Plus } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const progression = [
  "One problem",
  "One system",
  "More systems",
  "Connected business",
  "Complete business platform",
];

const buildUpModules = [
  "Staff Management",
  "Inventory",
  "Invoicing",
  "Accounting",
  "Customers",
  "Reports",
];

export function StartSmallSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Grow step by step"
        title="Maybe you don't need a complete system."
        description="Start with the part of your business causing the biggest problem."
      />

      {/* progression */}
      <Reveal>
        <ol className="mx-auto flex max-w-3xl flex-col items-center gap-1.5 sm:flex-row sm:justify-center sm:gap-2">
          {progression.map((stage, i) => {
            const isLast = i === progression.length - 1;
            return (
              <li key={stage} className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2">
                <span
                  className={
                    isLast
                      ? "rounded-lg bg-espresso px-4 py-2.5 text-center text-sm font-bold text-mustard shadow-card"
                      : "rounded-lg border border-taupe/40 bg-white/80 px-4 py-2.5 text-center text-sm font-semibold text-espresso shadow-card"
                  }
                >
                  {stage}
                </span>
                {!isLast && (
                  <ArrowDown
                    className="h-4 w-4 text-mustard-dark sm:-rotate-90"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </Reveal>

      {/* module equation */}
      <Reveal delay={120}>
        <div className="mt-10 rounded-xl border border-taupe/30 bg-white/70 p-6 shadow-card md:p-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {buildUpModules.map((moduleName, i) => (
              <span key={moduleName} className="flex items-center gap-2">
                <span className="rounded-lg bg-dustyblue/12 px-3.5 py-2 text-sm font-semibold text-espresso">
                  {moduleName}
                </span>
                {i < buildUpModules.length - 1 && (
                  <Plus className="h-3.5 w-3.5 text-dustyblue-dark" aria-hidden="true" />
                )}
              </span>
            ))}
            <span className="flex items-center gap-2">
              <span className="px-1 font-serif text-xl text-espresso" aria-hidden="true">
                =
              </span>
              <span className="rounded-lg bg-mustard px-4 py-2 text-sm font-bold text-espresso shadow-card">
                Your Complete Business System
              </span>
            </span>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-espresso/70">
            You don&apos;t have to spend millions building everything on day one.
            Start with what you need most, then add more as your business grows —
            every module is built to connect.
          </p>
          <div className="mt-6 text-center">
            <CTAButton href="/contact" size="lg" withArrow>
              Start With One Problem
            </CTAButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
