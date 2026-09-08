import { ArrowDown, ArrowRight } from "lucide-react";
import type { WorkflowStep } from "@/data/types";

/**
 * Renders an operational workflow as a numbered chain of steps —
 * vertical on mobile, horizontal wrap on larger screens.
 */
export function WorkflowDiagram({ steps }: { steps: WorkflowStep[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 md:flex-row md:flex-wrap md:items-stretch md:justify-center">
      {steps.map((step, i) => (
        <li key={step.label} className="flex flex-col items-center gap-2 md:flex-row">
          <div className="w-full rounded-lg border border-taupe/40 bg-white/80 px-4 py-3 text-center shadow-card md:w-44">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-dustyblue-dark">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="mt-0.5 font-semibold text-espresso">{step.label}</p>
            {step.detail && (
              <p className="mt-1 text-xs leading-snug text-espresso/60">
                {step.detail}
              </p>
            )}
          </div>
          {i < steps.length - 1 && (
            <>
              <ArrowDown className="h-4 w-4 text-mustard-dark md:hidden" aria-hidden="true" />
              <ArrowRight className="hidden h-4 w-4 shrink-0 text-mustard-dark md:block" aria-hidden="true" />
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
