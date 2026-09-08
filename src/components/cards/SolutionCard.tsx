"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Solution } from "@/data/types";
import { SolutionIcon } from "@/components/ui/SolutionIcon";
import { trackViewSolution } from "@/lib/analytics";

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <Link
      href={`/solutions#${solution.slug}`}
      onClick={() => trackViewSolution(solution.name, solution.slug)}
      className="group flex flex-col rounded-xl border border-taupe/30 bg-white/70 p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-dustyblue/50 hover:shadow-card-hover"
    >
      <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-dustyblue/15 text-dustyblue-dark transition-colors group-hover:bg-mustard/20 group-hover:text-mustard-dark">
        <SolutionIcon name={solution.icon} />
      </span>
      <h3 className="font-semibold text-espresso">{solution.name}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-espresso/65">
        {solution.promise}
      </p>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-dustyblue-dark group-hover:text-espresso">
        Explore
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
