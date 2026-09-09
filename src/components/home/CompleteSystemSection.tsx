import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const ring = [
  "Staff",
  "Inventory",
  "Orders",
  "Customers",
  "Invoicing",
  "Finance",
  "Procurement",
  "Projects",
  "Reports",
];

export function CompleteSystemSection() {
  const topRow = ring.slice(0, 3);
  const midLeft = ring[3];
  const midRight = ring[4];
  const bottomRow = ring.slice(5, 8);
  const last = ring[8];

  const node =
    "rounded-lg border border-cream/20 bg-cream/8 px-4 py-2.5 text-center text-sm font-semibold text-cream";

  return (
    <section className="bg-espresso">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="The complete platform"
          title="Or connect everything."
          description="For businesses that need more than one department or process connected, we can build a complete internal platform — every module reading from the same records."
        />
        <Reveal>
          <div className="mx-auto max-w-2xl space-y-3" role="img" aria-label="Diagram: staff, inventory, orders, customers, invoicing, finance, procurement, projects and reports all connecting to your business">
            <div className="grid grid-cols-3 gap-3">
              {topRow.map((m) => (
                <div key={m} className={node}>{m}</div>
              ))}
            </div>
            <div className="grid grid-cols-3 items-center gap-3">
              <div className={node}>{midLeft}</div>
              <div className="rounded-xl border-2 border-mustard bg-mustard/15 px-4 py-5 text-center shadow-card">
                <p className="font-serif text-lg font-bold uppercase tracking-wide text-mustard">
                  Your Business
                </p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-widest text-cream/60">
                  One connected system
                </p>
              </div>
              <div className={node}>{midRight}</div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {bottomRow.map((m) => (
                <div key={m} className={node}>{m}</div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div />
              <div className={node}>{last}</div>
              <div />
            </div>
          </div>
        </Reveal>
        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-4 text-center">
          <div className="flex flex-wrap justify-center gap-3">
            <span className="rounded-full border border-cream/20 px-4 py-1.5 text-sm text-cream/80">
              Complete systems: <strong className="text-mustard">₦5M – ₦15M+</strong>
            </span>
            <span className="rounded-full border border-cream/20 px-4 py-1.5 text-sm text-cream/80">
              Complex / multi-branch: <strong className="text-mustard">₦15M+</strong>
            </span>
          </div>
          <CTAButton href="/contact" size="lg" withArrow>
            Build My Business System
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
