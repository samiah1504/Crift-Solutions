import type { Metadata } from "next";
import { BarChart3, Boxes, ClipboardList, Sofa, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Case Studies — Business Systems in Practice",
  description:
    "Case studies from Crift Solutions: how custom business systems change inventory management, staff accountability, order management and business visibility for Nigerian businesses.",
  alternates: { canonical: "/case-studies" },
};

const categories = [
  {
    icon: Boxes,
    name: "Inventory Management",
    description:
      "How businesses stop stock from disappearing and start restocking from data.",
  },
  {
    icon: Users,
    name: "Staff Management",
    description:
      "How owners replace constant follow-up with clear assignments and accountability.",
  },
  {
    icon: Sofa,
    name: "Furniture & Interiors Operations",
    description:
      "How project-based businesses track procurement, production and profitability.",
  },
  {
    icon: ClipboardList,
    name: "Order Management",
    description:
      "How sellers move orders out of chats and into a pipeline that completes itself.",
  },
  {
    icon: BarChart3,
    name: "Business Dashboards",
    description:
      "How management sees the whole business on one screen instead of asking around.",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-24 lg:px-8">
        <Breadcrumbs
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Case Studies", href: "/case-studies" },
          ]}
        />
        <div className="mt-10">
          <SectionHeading
            eyebrow="Case studies"
            title="Systems in practice"
            description="We publish case studies only with real client permission and real results — no invented success stories. Detailed write-ups are being prepared in the categories below."
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.name}
              className="flex flex-col rounded-xl border border-taupe/30 bg-white/70 p-6 shadow-card"
            >
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-dustyblue/15 text-dustyblue-dark">
                <category.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-lg font-bold text-espresso">{category.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso/70">
                {category.description}
              </p>
              <p className="mt-4 inline-block w-fit rounded-full bg-mustard/20 px-3 py-1 text-xs font-semibold text-mustard-dark">
                Case study coming soon
              </p>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-espresso/60">
          In the meantime, the best way to judge how we think is to read the
          industry pages — they describe, in operational detail, the systems we
          build and the problems they solve.
        </p>
      </section>

      <CTASection
        headline="Want to be one of the case studies?"
        copy="Early clients get our closest attention — and the systems that become the stories we tell here. Tell us how your business works."
        primaryLabel="Start the Conversation"
        secondaryLabel="Browse Industries"
        secondaryHref="/industries"
      />
    </>
  );
}
