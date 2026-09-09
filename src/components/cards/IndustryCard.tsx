import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Industry } from "@/data/types";
import { IndustryVisual } from "@/components/mockups/IndustryVisual";

export function IndustryCard({ industry }: { industry: Industry }) {
  const exampleSystems = industry.systems
    .filter((s) => !s.name.toLowerCase().startsWith("complete"))
    .slice(0, 4);

  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-taupe/30 bg-white/70 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <IndustryVisual slug={industry.slug} />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-bold text-espresso">
          {industry.shortName}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-espresso/70">
          {industry.cardHook}
        </p>
        <ul className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">
          {exampleSystems.map((system) => (
            <li
              key={system.name}
              className="rounded-full bg-dustyblue/12 px-2.5 py-1 text-[0.7rem] font-semibold text-dustyblue-dark"
            >
              {system.name}
            </li>
          ))}
        </ul>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-dustyblue-dark group-hover:text-espresso">
          See what we build for {industry.shortName.toLowerCase()}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
