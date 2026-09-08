import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/data/types";

/**
 * Accessible FAQ using native <details>/<summary> — keyboard-navigable
 * with zero JavaScript.
 */
export function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <div className="divide-y divide-taupe/30 rounded-xl border border-taupe/30 bg-white/60">
      {items.map((item) => (
        <details key={item.question} className="group px-5 py-4 md:px-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-semibold text-espresso [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              className="h-5 w-5 shrink-0 text-dustyblue-dark transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="pb-2 pt-3 text-sm leading-relaxed text-espresso/70 md:text-base">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
