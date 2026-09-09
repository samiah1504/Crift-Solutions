import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardMockup } from "@/components/mockups/DashboardMockup";
import { CTAButton } from "@/components/ui/CTAButton";
import { cn } from "@/lib/utils";

/** Simplified phone view of the same dashboard — illustrative only. */
function PhoneMockup() {
  const rows = [
    { label: "Revenue today", value: "₦1.86M", tone: "accent" },
    { label: "Profit this month", value: "₦4.1M", tone: "accent" },
    { label: "Outstanding", value: "₦2.1M", tone: "warn" },
    { label: "Orders open", value: "23", tone: "default" },
    { label: "Low stock", value: "7 items", tone: "warn" },
    { label: "Staff present", value: "18 / 20", tone: "default" },
  ] as const;

  return (
    <figure className="mx-auto w-48 shrink-0 md:w-52" aria-label="Mobile view of a Crift dashboard (illustrative)">
      <div className="rounded-[2rem] border-[6px] border-espresso bg-espresso shadow-card-hover">
        <div className="overflow-hidden rounded-[1.6rem] bg-espresso-dark">
          <div className="flex items-center justify-center py-1.5">
            <span className="h-1 w-12 rounded-full bg-cream/20" aria-hidden="true" />
          </div>
          <div className="px-2.5 pb-3">
            <p className="px-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-mustard">
              My Business
            </p>
            <div className="mt-2 space-y-1.5">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-2.5 py-2",
                    row.tone === "accent" && "bg-mustard/15",
                    row.tone === "warn" && "bg-dustyblue/20",
                    row.tone === "default" && "bg-cream/8"
                  )}
                >
                  <span className="text-[0.6rem] text-cream/60">{row.label}</span>
                  <span
                    className={cn(
                      "text-[0.7rem] font-bold",
                      row.tone === "accent"
                        ? "text-mustard"
                        : row.tone === "warn"
                          ? "text-dustyblue-light"
                          : "text-cream"
                    )}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-2 text-center text-[0.62rem] text-espresso/50">
        Illustrative mobile view
      </figcaption>
    </figure>
  );
}

export function DashboardSection() {
  return (
    <section className="bg-cream-dark/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Business dashboards"
          title="Know what's happening in your business without being everywhere."
          description="Your business information shouldn't live in ten different places. One dashboard — on your laptop or your phone — showing the numbers you actually check."
        />
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start">
          <Reveal className="w-full flex-1">
            <DashboardMockup
              title="Management Dashboard — All Departments"
              stats={[
                { label: "Revenue this month", value: "₦18.2M", tone: "accent" },
                { label: "Expenses", value: "₦6.4M" },
                { label: "Profit", value: "₦4.1M", tone: "accent" },
                { label: "Orders", value: "312" },
                { label: "Inventory value", value: "₦23.4M" },
                { label: "Staff present", value: "18 / 20" },
                { label: "Outstanding payments", value: "₦2.1M", tone: "warn" },
                { label: "Open tasks", value: "41" },
                { label: "Active customers", value: "1,208" },
              ]}
            />
          </Reveal>
          <Reveal delay={120}>
            <PhoneMockup />
          </Reveal>
        </div>
        <div className="mt-8 text-center">
          <CTAButton href="/contact" variant="dark" withArrow>
            Build My Business Dashboard
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
