import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { n: 1, text: "Tell us how your business works.", you: true },
  { n: 2, text: "We identify the problems." },
  { n: 3, text: "We recommend what should be built." },
  { n: 4, text: "We map the workflow." },
  { n: 5, text: "We design the system." },
  { n: 6, text: "We build it." },
  { n: 7, text: "You test it.", you: true },
  { n: 8, text: "We implement and train your team." },
  { n: 9, text: "We support you after launch." },
];

export function ProcessSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <SectionHeading
        eyebrow="How it works"
        title="You don't need to come with a technical specification."
        description="Describing your business in software terms is our job. Here's the whole journey — your part is steps 1 and 7."
      />
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, i) => (
          <Reveal key={step.n} delay={Math.min(i * 40, 200)}>
            <li
              className={
                step.you
                  ? "flex h-full items-start gap-3 rounded-xl border border-mustard/60 bg-mustard/10 p-4"
                  : "flex h-full items-start gap-3 rounded-xl border border-taupe/30 bg-white/80 p-4 shadow-card"
              }
            >
              <span
                className={
                  step.you
                    ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mustard font-serif text-sm font-bold text-espresso"
                    : "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-espresso font-serif text-sm font-bold text-mustard"
                }
              >
                {step.n}
              </span>
              <div>
                <p className="font-semibold leading-snug text-espresso">{step.text}</p>
                {step.you && (
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-mustard-dark">
                    Your part
                  </p>
                )}
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
      <p className="mt-6 text-center text-sm text-espresso/60">
        Want the detail?{" "}
        <Link href="/how-it-works" className="font-semibold text-dustyblue-dark underline hover:text-espresso">
          Read the full process
        </Link>
      </p>
    </section>
  );
}
