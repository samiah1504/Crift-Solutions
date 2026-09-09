import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ProblemCardsSection } from "@/components/home/ProblemCardsSection";
import { StartSmallSection } from "@/components/home/StartSmallSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { SolutionsGridSection } from "@/components/home/SolutionsGridSection";
import { WorkflowsSection } from "@/components/home/WorkflowsSection";
import { DashboardSection } from "@/components/home/DashboardSection";
import { StaffSection, InvoicingSection } from "@/components/home/FeatureSections";
import { CompleteSystemSection } from "@/components/home/CompleteSystemSection";
import { HomePricingSection } from "@/components/home/HomePricingSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { BeforeAfterSection } from "@/components/home/BeforeAfterSection";
import { ExamplesSection } from "@/components/home/ExamplesSection";
import { HomeFAQSection } from "@/components/home/HomeFAQSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Crift Solutions — Custom Business Systems in Nigeria",
  description:
    "Stop running your business from WhatsApp, spreadsheets and memory. Crift builds custom business systems around how your business actually works — staff, inventory, invoicing, accounting, orders, projects and complete operations. From ₦500K.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemCardsSection />
      <StartSmallSection />
      <IndustriesSection />
      <SolutionsGridSection />
      <WorkflowsSection />
      <DashboardSection />
      <StaffSection />
      <InvoicingSection />
      <CompleteSystemSection />
      <HomePricingSection />
      <ProcessSection />
      <BeforeAfterSection />
      <ExamplesSection />
      <HomeFAQSection />
      <CTASection
        headline="Tell us what's currently frustrating you."
        copy="You don't need to know the technical solution. Tell us what you currently do manually, what keeps going wrong, or what you wish you could see from one dashboard."
        primaryLabel="Help Me Figure It Out"
        primaryHref="/contact"
        whatsappMessage="Hello Crift, something in my business isn't working and I'd like your help figuring out what to build."
        footnote="Not sure what you need? That's exactly what we're here to help with."
      />
    </>
  );
}
