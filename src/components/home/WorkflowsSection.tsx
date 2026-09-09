import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const workflows = [
  {
    industry: "Interior Design",
    slug: "interior-design",
    steps: [
      "Client enquiry",
      "Site visit",
      "Design",
      "Client approval",
      "Quotation",
      "Payment",
      "Procurement",
      "Delivery",
      "Installation",
      "Completion",
    ],
  },
  {
    industry: "Fashion House",
    slug: "fashion-houses",
    steps: [
      "Order",
      "Measurement",
      "Design",
      "Cutting",
      "Sewing",
      "Fitting",
      "Alteration",
      "Completion",
      "Delivery",
    ],
  },
  {
    industry: "School",
    slug: "schools",
    steps: [
      "Student registration",
      "Fee invoice",
      "Payment",
      "Attendance",
      "Results",
      "Parent communication",
    ],
  },
  {
    industry: "Retail",
    slug: "retail",
    steps: [
      "Purchase",
      "Stock received",
      "Inventory",
      "Sale",
      "Payment",
      "Stock deduction",
      "Customer record",
      "Report",
    ],
  },
];

export function WorkflowsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <SectionHeading
        eyebrow="What custom actually means"
        title="Built around the way your business actually works."
        description="Generic software forces you to change your process to fit its templates. We do the opposite: your real workflow becomes the system."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {workflows.map((workflow, i) => (
          <Reveal key={workflow.industry} delay={(i % 2) * 80}>
            <article className="h-full rounded-xl border border-taupe/30 bg-white/80 p-5 shadow-card md:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-serif text-lg font-bold uppercase tracking-wide text-espresso">
                  {workflow.industry}
                </h3>
                <Link
                  href={`/industries/${workflow.slug}`}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-dustyblue-dark hover:text-espresso"
                >
                  Full page
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <ol className="mt-4 flex flex-wrap items-center gap-y-2">
                {workflow.steps.map((step, stepIndex) => (
                  <li key={step} className="flex items-center">
                    <span className="rounded-md bg-cream-dark px-2.5 py-1.5 text-xs font-semibold text-espresso/85">
                      {step}
                    </span>
                    {stepIndex < workflow.steps.length - 1 && (
                      <ArrowRight
                        className="mx-1 h-3.5 w-3.5 shrink-0 text-mustard-dark"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-taupe/25 pt-3 text-sm text-espresso/65">
                This entire process can live inside your own business system —
                tracked, visible and accountable at every step.
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
