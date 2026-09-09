import Link from "next/link";
import { ArrowRight, Banknote, Boxes, LayoutDashboard, MessageSquareWarning, Receipt, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const problems = [
  {
    icon: Users,
    pain: "I can't keep track of my staff.",
    solution: "Staff Management System",
    description:
      "Track attendance, tasks, leave, payroll, performance and staff activity.",
    price: "From ₦500K",
    href: "/solutions#people",
    cta: "See Staff Solutions",
  },
  {
    icon: Boxes,
    pain: "I don't know exactly what I have in stock.",
    solution: "Inventory Management System",
    description:
      "Track stock-in, stock-out, transfers, reserved items, barcode scans and low-stock alerts.",
    price: "From ₦500K",
    href: "/solutions#operations",
    cta: "See Inventory Solutions",
  },
  {
    icon: Receipt,
    pain: "I'm tired of creating invoices manually.",
    solution: "Invoicing & Payment System",
    description:
      "Create quotations, invoices and receipts while tracking payments, balances and outstanding amounts.",
    price: "From ₦500K",
    href: "/solutions#money",
    cta: "See Invoicing Solutions",
  },
  {
    icon: Banknote,
    pain: "I don't know where the money is going.",
    solution: "Financial Management System",
    description:
      "Track income, expenses, payables, receivables, cash flow and business profitability.",
    price: "From ₦750K",
    href: "/solutions#money",
    cta: "See Financial Solutions",
  },
  {
    icon: MessageSquareWarning,
    pain: "Everything is happening on WhatsApp.",
    solution: "Custom Business Management System",
    description:
      "Bring customers, orders, payments, staff, inventory and operations into one organised system.",
    price: "From ₦1.5M",
    href: "/solutions",
    cta: "See Complete Systems",
  },
  {
    icon: LayoutDashboard,
    pain: "I want to see what's happening in my business from my phone.",
    solution: "Business Dashboard",
    description:
      "See sales, expenses, stock, staff, orders, tasks and outstanding payments in one place.",
    price: "From ₦500K",
    href: "/solutions#control",
    cta: "See Dashboards",
  },
];

export function ProblemCardsSection() {
  return (
    <section className="bg-cream-dark/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Start from the problem"
          title="What's giving you headache right now?"
          description="You may not need a complete business management system. You may just need to fix one thing."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, i) => (
            <Reveal key={problem.pain} delay={(i % 3) * 70}>
              <article className="flex h-full flex-col rounded-xl border border-taupe/30 bg-white/80 p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-espresso text-mustard">
                    <problem.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-serif text-lg font-semibold leading-snug text-espresso">
                    &ldquo;{problem.pain}&rdquo;
                  </p>
                </div>
                <div className="mt-4 border-t border-taupe/25 pt-4">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-dustyblue-dark">
                    {problem.solution}
                  </p>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-espresso/70">
                    {problem.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-1 items-end justify-between gap-3">
                  <span className="rounded-full bg-mustard/20 px-3 py-1 text-sm font-bold text-mustard-dark">
                    {problem.price}
                  </span>
                  <Link
                    href={problem.href}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-espresso hover:text-dustyblue-dark"
                  >
                    {problem.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-espresso/60">
          Different problem?{" "}
          <Link href="/contact" className="font-semibold text-dustyblue-dark underline hover:text-espresso">
            Tell us what isn&apos;t working
          </Link>{" "}
          — identifying the right system is our job, not yours.
        </p>
      </div>
    </section>
  );
}
