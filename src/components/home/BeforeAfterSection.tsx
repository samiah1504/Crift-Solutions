import { Check, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppInlineButton } from "@/components/WhatsAppButton";

const before = [
  "WhatsApp chats as the business record",
  "Excel sheets that disagree with each other",
  "Paper records and receipt books",
  "Manual calculations and reconciliation",
  "Scattered customer information",
  "Unclear stock levels",
  "Constant staff follow-up",
  "Manual reports — when they happen",
  "Everything depends on the owner",
];

const after = [
  "Centralised, searchable information",
  "Clear workflows for every process",
  "Staff accountability built in",
  "Automated reminders and processes",
  "Inventory visibility at all times",
  "Payment tracking to the last naira",
  "Business dashboards on your phone",
  "Reports generated automatically",
  "Better control — less dependency on you",
];

export function BeforeAfterSection() {
  return (
    <section className="bg-cream-dark/60">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading eyebrow="The difference" title="Same business. More control." />
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border border-taupe/40 bg-white/60 p-6 md:p-7">
              <h3 className="font-serif text-xl font-bold uppercase tracking-wide text-espresso/55">
                Before Crift
              </h3>
              <ul className="mt-4 space-y-2.5">
                {before.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-espresso/65 md:text-base">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-taupe" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-xl bg-espresso p-6 shadow-card-hover md:p-7">
              <h3 className="font-serif text-xl font-bold uppercase tracking-wide text-mustard">
                With Crift
              </h3>
              <ul className="mt-4 space-y-2.5">
                {after.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-cream/85 md:text-base">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-mustard" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-espresso/60">
          Your system is built to your needs — you get the pieces your business
          actually requires, not a fixed bundle of features.
        </p>
        <div className="mt-6 text-center">
          <WhatsAppInlineButton
            message="Hello Crift, I want more control over how my business runs. Can we talk?"
            location="before_after_section"
            label="Talk to Crift on WhatsApp"
          />
        </div>
      </div>
    </section>
  );
}
