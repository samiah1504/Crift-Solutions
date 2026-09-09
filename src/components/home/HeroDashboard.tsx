import { Bell, CircleUserRound } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * "Crift Business Overview" — an illustrative mockup of the kind of
 * management dashboard Crift builds. Visual demonstration only; clearly
 * captioned as not real customer data.
 */

const todayStats = [
  { label: "Sales", value: "₦4.8M", tone: "accent" },
  { label: "Orders", value: "37", tone: "default" },
  { label: "Outstanding", value: "₦2.1M", tone: "warn" },
  { label: "Staff", value: "18 / 20", tone: "default" },
  { label: "Low stock", value: "7", tone: "warn" },
  { label: "Tasks", value: "41", tone: "default" },
] as const;

const staffRows = [
  { name: "Amina", status: "On duty", done: 6 },
  { name: "Chinedu", status: "On duty", done: 4 },
  { name: "Fatima", status: "Leave", done: 0 },
];

const stockRows = [
  { item: "Item A-102", level: 72 },
  { item: "Item B-034", level: 38 },
  { item: "Item C-311", level: 12 },
];

export function HeroDashboard({ className }: { className?: string }) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-taupe/40 bg-espresso shadow-card-hover",
        className
      )}
    >
      {/* top bar */}
      <div className="flex items-center justify-between border-b border-cream/10 px-4 py-2.5">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-mustard">
          Crift Business Overview
        </span>
        <span className="flex items-center gap-2 text-cream/50">
          <Bell className="h-3.5 w-3.5" aria-hidden="true" />
          <CircleUserRound className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="p-4">
        <p className="text-sm font-semibold text-cream">Good morning, Admin.</p>
        <p className="mt-0.5 text-[0.65rem] font-semibold uppercase tracking-widest text-cream/45">
          Today&apos;s overview
        </p>

        {/* today's stats */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {todayStats.map((stat) => (
            <div
              key={stat.label}
              className={cn(
                "rounded-lg px-2.5 py-2",
                stat.tone === "accent" && "bg-mustard/15",
                stat.tone === "warn" && "bg-dustyblue/20",
                stat.tone === "default" && "bg-cream/8"
              )}
            >
              <p className="text-[0.6rem] font-medium uppercase tracking-wide text-cream/55">
                {stat.label}
              </p>
              <p
                className={cn(
                  "text-base font-bold tracking-tight md:text-lg",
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
        </div>

        {/* smaller panels */}
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {/* Staff activity */}
          <div className="rounded-lg bg-cream/8 p-2.5">
            <p className="text-[0.6rem] font-bold uppercase tracking-wide text-cream/55">
              Staff activity
            </p>
            <ul className="mt-1.5 space-y-1">
              {staffRows.map((row) => (
                <li key={row.name} className="flex items-center justify-between text-[0.68rem]">
                  <span className="text-cream/80">{row.name}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[0.58rem] font-semibold",
                      row.status === "On duty"
                        ? "bg-mustard/20 text-mustard"
                        : "bg-cream/10 text-cream/50"
                    )}
                  >
                    {row.status === "On duty" ? `${row.done} tasks done` : "On leave"}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Inventory */}
          <div className="rounded-lg bg-cream/8 p-2.5">
            <p className="text-[0.6rem] font-bold uppercase tracking-wide text-cream/55">
              Inventory
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {stockRows.map((row) => (
                <li key={row.item} className="text-[0.68rem]">
                  <div className="flex justify-between text-cream/80">
                    <span>{row.item}</span>
                    <span className={row.level < 20 ? "font-semibold text-dustyblue-light" : ""}>
                      {row.level}%
                    </span>
                  </div>
                  <div className="mt-0.5 h-1 rounded-full bg-cream/10" aria-hidden="true">
                    <div
                      className={cn(
                        "h-1 rounded-full",
                        row.level < 20 ? "bg-dustyblue" : "bg-mustard/80"
                      )}
                      style={{ width: `${row.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Revenue mini chart */}
          <div className="rounded-lg bg-cream/8 p-2.5">
            <div className="flex items-baseline justify-between">
              <p className="text-[0.6rem] font-bold uppercase tracking-wide text-cream/55">
                Revenue · 7 days
              </p>
              <p className="text-[0.68rem] font-bold text-mustard">₦21.4M</p>
            </div>
            <div className="mt-2 flex h-10 items-end gap-1" aria-hidden="true">
              {[42, 58, 40, 66, 54, 78, 92].map((h, i) => (
                <span
                  key={i}
                  className={cn("flex-1 rounded-sm", i === 6 ? "bg-mustard" : "bg-dustyblue/70")}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Orders / expenses / tasks strip */}
          <div className="flex flex-col justify-between gap-1.5">
            <div className="flex items-center justify-between rounded-lg bg-cream/8 px-2.5 py-1.5 text-[0.68rem]">
              <span className="text-cream/65">Orders in progress</span>
              <span className="font-bold text-cream">23</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-cream/8 px-2.5 py-1.5 text-[0.68rem]">
              <span className="text-cream/65">Expenses this week</span>
              <span className="font-bold text-cream">₦412K</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-mustard/15 px-2.5 py-1.5 text-[0.68rem]">
              <span className="text-cream/75">Tasks overdue</span>
              <span className="font-bold text-mustard">3</span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-cream/10 px-4 py-2 text-[0.62rem] text-cream/45">
        Visual demonstration of a Crift-built system — not real customer data.
      </figcaption>
    </figure>
  );
}
