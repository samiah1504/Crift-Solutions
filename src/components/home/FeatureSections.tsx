import { CircleCheck } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/* ============ SECTION 8 — STAFF MANAGEMENT ============ */

const staffFeatures = [
  "Attendance & clock-in records",
  "Task assignment & completion",
  "Staff activity history",
  "Leave management",
  "Payroll & payslips",
  "Performance tracking",
  "Departments & roles",
  "Access permissions",
];

const staffMockRows = [
  { name: "Amina Bello", role: "Sales", status: "Present · 8:02am", tasks: "6 / 7 tasks", ok: true },
  { name: "Chinedu Okoro", role: "Store", status: "Present · 8:15am", tasks: "4 / 5 tasks", ok: true },
  { name: "Fatima Yusuf", role: "Accounts", status: "On leave", tasks: "—", ok: false },
  { name: "Emeka Nwosu", role: "Dispatch", status: "Late · 9:40am", tasks: "2 / 6 tasks", ok: false },
];

function StaffMockup() {
  return (
    <figure className="overflow-hidden rounded-xl border border-taupe/40 bg-espresso shadow-card-hover">
      <div className="flex items-center justify-between border-b border-cream/10 px-4 py-2.5">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-mustard">
          Staff Management
        </span>
        <span className="text-[0.65rem] text-cream/50">Today</span>
      </div>
      <div className="p-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Present", value: "18 / 20" },
            { label: "On leave", value: "1" },
            { label: "Tasks done", value: "41" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg bg-cream/8 px-2.5 py-2">
              <p className="text-[0.6rem] uppercase tracking-wide text-cream/55">{s.label}</p>
              <p className="text-sm font-bold text-cream">{s.value}</p>
            </div>
          ))}
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {staffMockRows.map((row) => (
            <li key={row.name} className="flex items-center justify-between rounded-lg bg-cream/8 px-3 py-2">
              <div>
                <p className="text-xs font-semibold text-cream">{row.name}</p>
                <p className="text-[0.62rem] text-cream/50">{row.role}</p>
              </div>
              <div className="text-right">
                <p className={cn("text-[0.65rem] font-semibold", row.ok ? "text-mustard" : "text-dustyblue-light")}>
                  {row.status}
                </p>
                <p className="text-[0.62rem] text-cream/50">{row.tasks}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="border-t border-cream/10 px-4 py-2 text-[0.62rem] text-cream/45">
        System concept — illustrative data only.
      </figcaption>
    </figure>
  );
}

export function StaffSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-dustyblue-dark">
            Staff management
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-espresso md:text-4xl">
            Know who is working, what they&apos;ve been assigned and what has
            been completed.
          </h2>
          <p className="mt-4 leading-relaxed text-espresso/75">
            Staff management can be a standalone system or part of your complete
            business platform — either way, accountability stops depending on
            your memory and your phone calls.
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {staffFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-espresso/80">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-mustard-dark" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <CTAButton href="/contact" withArrow>
              Build Staff Management
            </CTAButton>
            <span className="rounded-full bg-mustard/20 px-3.5 py-1.5 text-sm font-bold text-mustard-dark">
              From ₦500K
            </span>
          </div>
        </div>
        <Reveal>
          <StaffMockup />
        </Reveal>
      </div>
    </section>
  );
}

/* ============ SECTION 9 — INVOICING & FINANCIAL MANAGEMENT ============ */

const financeFeatures = [
  "Quotations & proforma invoices",
  "Invoices & receipts",
  "Payment tracking & balances",
  "Customer statements",
  "Expenses & income",
  "Payables & receivables",
  "Profitability reporting",
  "Business reports",
];

function InvoiceMockup() {
  const lines = [
    { item: "Office chairs (×12)", amount: "₦960,000" },
    { item: "Conference table", amount: "₦450,000" },
    { item: "Delivery & installation", amount: "₦120,000" },
  ];
  return (
    <figure className="overflow-hidden rounded-xl border border-taupe/40 bg-white shadow-card-hover">
      <div className="flex items-center justify-between border-b border-taupe/25 bg-espresso px-4 py-2.5">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-mustard">
          Invoice #INV-0247
        </span>
        <span className="rounded-full bg-mustard/20 px-2 py-0.5 text-[0.6rem] font-bold uppercase text-mustard">
          Part-paid
        </span>
      </div>
      <div className="p-4">
        <div className="flex justify-between text-xs text-espresso/60">
          <div>
            <p className="font-semibold text-espresso">Bello Interiors Ltd</p>
            <p>Client: Sunrise Hotels</p>
          </div>
          <div className="text-right">
            <p>Issued: 04 Sep 2026</p>
            <p>Due: 18 Sep 2026</p>
          </div>
        </div>
        <ul className="mt-3 divide-y divide-taupe/20 border-y border-taupe/25 text-xs">
          {lines.map((line) => (
            <li key={line.item} className="flex justify-between py-2">
              <span className="text-espresso/75">{line.item}</span>
              <span className="font-semibold text-espresso">{line.amount}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 space-y-1 text-xs">
          <div className="flex justify-between text-espresso/70">
            <span>Total</span>
            <span className="font-bold text-espresso">₦1,530,000</span>
          </div>
          <div className="flex justify-between text-espresso/70">
            <span>Paid</span>
            <span className="font-semibold text-mustard-dark">₦1,000,000</span>
          </div>
          <div className="flex justify-between rounded-md bg-dustyblue/12 px-2 py-1.5 font-semibold text-dustyblue-dark">
            <span>Outstanding balance</span>
            <span>₦530,000</span>
          </div>
        </div>
      </div>
      <figcaption className="border-t border-taupe/25 px-4 py-2 text-[0.62rem] text-espresso/45">
        System concept — illustrative data only.
      </figcaption>
    </figure>
  );
}

export function InvoicingSection() {
  return (
    <section className="bg-cream-dark/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="order-last lg:order-first">
            <InvoiceMockup />
          </Reveal>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-dustyblue-dark">
              Invoicing &amp; financial management
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-espresso md:text-4xl">
              Your invoices, payments and business numbers should not be
              scattered.
            </h2>
            <p className="mt-4 leading-relaxed text-espresso/75">
              Business financial management and accounting workflows can be
              built around your operations — so every invoice, payment and
              expense lands in one place, and profit stops being a guess.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {financeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-espresso/80">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-mustard-dark" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <CTAButton href="/contact" withArrow>
                Build My Invoicing System
              </CTAButton>
              <span className="rounded-full bg-mustard/20 px-3.5 py-1.5 text-sm font-bold text-mustard-dark">
                From ₦500K
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-espresso/50">
              Where your business requires regulated or statutory accounting
              software, we build the operational workflows around it rather than
              replacing it — and we&apos;ll tell you which applies to you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
