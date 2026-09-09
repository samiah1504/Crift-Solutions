import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SolutionIcon } from "@/components/ui/SolutionIcon";
import { solutionCategories, solutions } from "@/data/solutions";
import type { SolutionCategory } from "@/data/types";

const categoryOrder: SolutionCategory[] = [
  "operations",
  "people",
  "money",
  "customers",
  "control",
  "automation",
];

export function SolutionsGridSection() {
  return (
    <section className="bg-espresso">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="What can Crift build?"
          title="If your business has a process, we can help turn it into a system."
          description="Every item below is a real system we build — each one answering a daily business problem, alone or connected."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categoryOrder.map((categoryKey) => {
            const category = solutionCategories[categoryKey];
            const items = solutions.filter((s) => s.category === categoryKey);
            return (
              <div
                key={categoryKey}
                className="rounded-xl border border-cream/12 bg-cream/5 p-5"
              >
                <h3 className="font-serif text-lg font-bold uppercase tracking-wide text-mustard">
                  {category.name}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {items.map((solution) => (
                    <li key={solution.slug} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-dustyblue/25 text-dustyblue-light">
                        <SolutionIcon name={solution.icon} className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-cream">{solution.name}</p>
                        <p className="text-xs leading-relaxed text-cream/60">
                          {solution.promise}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 rounded-lg bg-mustard px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-mustard-light"
          >
            Explore every system in detail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
