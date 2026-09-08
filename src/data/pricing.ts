import type { PricingTier } from "@/components/cards/PricingCard";

export const pricingTiers: PricingTier[] = [
  {
    name: "Focused Business Tool",
    range: "₦500K – ₦1.5M",
    forWho: "For one specific operational problem — solved properly.",
    examples: [
      "School fee management",
      "Staff attendance",
      "Basic inventory",
      "Invoicing & receipts",
      "Task management",
    ],
  },
  {
    name: "Core Business System",
    range: "₦1.5M – ₦5M",
    forWho: "For several connected processes working as one system.",
    examples: [
      "Inventory + invoicing + expenses",
      "Orders + customers + payments",
      "Staff + attendance + payroll",
      "One dashboard across the modules",
    ],
    highlighted: true,
  },
  {
    name: "Complete Business System",
    range: "₦5M – ₦15M+",
    forWho: "For businesses connecting multiple departments and workflows.",
    examples: [
      "Operations, people, money and customers connected",
      "Role-based access for the whole team",
      "Portals for customers, clients or parents",
      "Management dashboards and reports",
    ],
  },
  {
    name: "Complex / Enterprise",
    range: "₦15M+",
    forWho: "For highly customised, multi-branch or complex operations.",
    examples: [
      "Multi-branch and multi-company structures",
      "Deep integrations with existing software",
      "Advanced security and audit requirements",
      "Phased, long-term implementation",
    ],
  },
];

export const pricingDisclaimer =
  "These are indicative ranges, not quotations. Final pricing depends on users, modules, integrations, workflow complexity, security requirements and implementation scope — we confirm the scope with you before any commitment.";
