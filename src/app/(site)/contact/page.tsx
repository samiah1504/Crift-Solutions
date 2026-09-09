import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LeadForm } from "@/components/forms/LeadForm";
import { ContactChannels } from "@/components/forms/ContactChannels";

export const metadata: Metadata = {
  title: "Contact — Let's Talk About How Your Business Works",
  description:
    "Tell Crift Solutions what's frustrating you about running your business. No technical specification needed — we'll study your workflow and recommend what should be built.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <Breadcrumbs
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />
      <div className="mt-10">
        <SectionHeading
          eyebrow="Business diagnosis"
          title="Let's figure out what your business needs."
          description="You don't need to arrive with a specification. Answer a few questions in your own words — we'll identify what should become a system."
          align="left"
        />
      </div>
      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-white/60" aria-hidden="true" />}>
          <LeadForm />
        </Suspense>
        <ContactChannels />
      </div>
    </section>
  );
}
