import type { DashboardStat } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * Illustrative dashboard mockup. Values are visual examples only —
 * clearly labelled as such, never presented as real client data.
 */
export function DashboardMockup({
  title,
  stats,
  className,
}: {
  title: string;
  stats: DashboardStat[];
  className?: string;
}) {
  return (
    <figure className={cn("overflow-hidden rounded-xl border border-taupe/40 bg-espresso shadow-card-hover", className)}>
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-cream/25" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-cream/25" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-mustard/70" aria-hidden="true" />
        <span className="ml-3 text-xs font-medium text-cream/60">{title}</span>
      </div>
      <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 md:p-5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={cn(
              "rounded-lg p-3.5",
              stat.tone === "accent" && "bg-mustard/15",
              stat.tone === "warn" && "bg-dustyblue/20",
              (!stat.tone || stat.tone === "default") && "bg-cream/8"
            )}
          >
            <p className="text-[0.68rem] font-medium uppercase tracking-wide text-cream/55">
              {stat.label}
            </p>
            <p
              className={cn(
                "mt-1 text-lg font-bold tracking-tight md:text-xl",
                stat.tone === "accent"
                  ? "text-mustard"
                  : stat.tone === "warn"
                    ? "text-dustyblue-light"
                    : "text-cream"
              )}
            >
              {stat.value}
            </p>
          </div>
        ))}
        {/* simple bar sketch to suggest reporting */}
        <div className="col-span-2 flex h-20 items-end gap-1.5 rounded-lg bg-cream/8 p-3 sm:col-span-3" aria-hidden="true">
          {[35, 55, 40, 70, 52, 80, 62, 90, 74, 58, 84, 66].map((h, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-sm", i % 3 === 1 ? "bg-mustard/80" : "bg-dustyblue/70")}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <figcaption className="border-t border-cream/10 px-4 py-2 text-[0.68rem] text-cream/45">
        Illustrative example of a Crift dashboard — not real client data.
      </figcaption>
    </figure>
  );
}
