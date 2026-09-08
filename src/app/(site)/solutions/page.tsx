import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SolutionIcon } from "@/components/ui/SolutionIcon";
import { CTASection } from "@/components/sections/CTASection";
import { CTAButton } from "@/components/ui/CTAButton";
import { solutionCategories, solutions } from "@/data/solutions";
import type { SolutionCategory } from "@/data/types";

export const metadata: Metadata = {
  title: "What We Can Build — Custom Business Systems & Modules",
  description:
    "Explore the systems Crift Solutions builds for Nigerian businesses: inventory, staff management, invoicing, financial management, customer portals, dashboards, approvals and workflow automation — one module or a complete platform.",
  alternates: { canonical: "/solutions" },
};

const categoryOrder: SolutionCategory[] = [
  "operations",
  "people",
  "money",
  "customers",
  "control",
  "automation",
];

export default function SolutionsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          crumbs={[
            { name: "Home", href: "/" },
            { name: "What We Build", href: "/solutions" },
          ]}
        />
        <div className="mt-10">
          <SectionHeading
            eyebrow="What we build"
            title="What can we build for your business?"
            description="Every system below is built custom, around your workflow. Start with the one that solves your biggest problem — they all connect as you grow."
          />
        </div>
      </section>

      {categoryOrder.map((categoryKey, index) => {
        const category = solutionCategories[categoryKey];
        const items = solutions.filter((s) => s.category === categoryKey);
        const dark = index % 2 === 1;
        return (
          <section
            key={categoryKey}
            id={categoryKey}
            className={dark ? "bg-espresso" : undefined}
          >
            <div className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 md:py-20 lg:px-8">
              <div className="mb-8 max-w-2xl">
                <h2
                  className={`font-serif text-2xl font-bold uppercase tracking-wide md:text-3xl ${dark ? "text-mustard" : "text-espresso"}`}
                >
                  {category.name}
                </h2>
                <p className={`mt-2 ${dark ? "text-cream/70" : "text-espresso/70"}`}>
                  {category.description}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((solution) => (
                  <article
                    key={solution.slug}
                    id={solution.slug}
                    className={`scroll-mt-24 rounded-xl border p-5 ${
                      dark
                        ? "border-cream/12 bg-cream/5"
                        : "border-taupe/30 bg-white/70 shadow-card"
                    }`}
                  >
                    <span
                      className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                        dark
                          ? "bg-mustard/15 text-mustard"
                          : "bg-dustyblue/15 text-dustyblue-dark"
                      }`}
                    >
                      <SolutionIcon name={solution.icon} />
                    </span>
                    <h3 className={`font-semibold ${dark ? "text-cream" : "text-espresso"}`}>
                      {solution.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm font-medium ${dark ? "text-cream/80" : "text-espresso/80"}`}
                    >
                      {solution.promise}
                    </p>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${dark ? "text-cream/60" : "text-espresso/60"}`}
                    >
                      {solution.description}
                    </p>
                  </article>
                ))}
              </div>
              <div className="mt-8">
                <CTAButton
                  href="/contact"
                  variant={dark ? "primary" : "dark"}
                  withArrow
                >
                  Get a System Recommendation
                </CTAButton>
              </div>
            </div>
          </section>
        );
      })}

      <CTASection
        headline="Don't see exactly what you need?"
        copy="These are our most common building blocks — not the limit. If your process is unusual, that's exactly what custom systems are for. Show us how your business works."
        primaryLabel="Tell Us How Your Business Works"
        secondaryLabel="Browse Industries"
        secondaryHref="/industries"
      />
    </>
  );
}
