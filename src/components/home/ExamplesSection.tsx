import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardMockup } from "@/components/mockups/DashboardMockup";
import type { DashboardStat } from "@/data/types";

/**
 * "Examples of what we can build" — honest system concepts, never
 * presented as real client projects.
 */
const concepts: { title: string; href: string; stats: DashboardStat[] }[] = [
  {
    title: "School Management — System Concept",
    href: "/industries/schools",
    stats: [
      { label: "Students", value: "642" },
      { label: "Fees collected", value: "₦48.2M", tone: "accent" },
      { label: "Outstanding", value: "₦9.7M", tone: "warn" },
    ],
  },
  {
    title: "Retail Operations — System Concept",
    href: "/industries/retail",
    stats: [
      { label: "Sales today", value: "₦1.86M", tone: "accent" },
      { label: "Stock value", value: "₦23.4M" },
      { label: "Low stock", value: "14 items", tone: "warn" },
    ],
  },
  {
    title: "Interior Design Projects — System Concept",
    href: "/industries/interior-design",
    stats: [
      { label: "Active projects", value: "7" },
      { label: "Project value", value: "₦96M", tone: "accent" },
      { label: "Avg. margin", value: "27%", tone: "accent" },
    ],
  },
  {
    title: "Hajj & Umrah — System Concept",
    href: "/industries/hajj-umrah",
    stats: [
      { label: "Pilgrims", value: "418" },
      { label: "Fully paid", value: "301", tone: "accent" },
      { label: "Visas issued", value: "352", tone: "warn" },
    ],
  },
];

export function ExamplesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Examples of what we can build"
        title="What a Crift system could look like for you"
        description="These are system concepts and example workflows — honest illustrations of what we build, not real client data. Real case studies will be published with client permission."
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {concepts.map((concept, i) => (
          <Reveal key={concept.title} delay={(i % 4) * 60}>
            <Link href={concept.href} className="group block">
              <DashboardMockup
                title={concept.title}
                stats={concept.stats}
                className="transition-transform group-hover:-translate-y-0.5"
              />
              <span className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-dustyblue-dark group-hover:text-espresso">
                Explore this industry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
