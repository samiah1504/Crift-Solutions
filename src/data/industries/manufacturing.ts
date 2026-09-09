import type { Industry } from "../types";

export const manufacturing: Industry = {
  slug: "manufacturing",
  name: "Manufacturing",
  shortName: "Manufacturing",
  cardHook:
    "Raw materials in, finished goods out, true costs known — production under control.",
  hero: {
    headline:
      "Know what went into production, what came out and what it actually cost.",
    subheadline:
      "Raw materials, bills of materials, production batches, quality checks, finished goods and true unit costs — one system across the factory floor and the front office.",
  },
  understanding:
    "Materials are issued to the floor and the paper trail stops there. Output figures come from supervisors' notebooks. Waste is a shrug. Machine downtime is remembered, not recorded. And when the accountant finally computes costs, the numbers are months old and averaged into meaninglessness. Manufacturing margin is made — or lost — batch by batch. That's the level your records need to work at.",
  problems: [
    {
      pain: "Materials issued to production never quite match output.",
      answer: "Batch records reconciling inputs, outputs and waste",
    },
    {
      pain: "I don't know the real cost of a unit until months later.",
      answer: "Live costing per batch and per unit",
    },
    {
      pain: "Production planning is guesswork against uncertain stock.",
      answer: "Production planning tied to material availability",
    },
    {
      pain: "Quality failures are found by customers, not by us.",
      answer: "Quality checks recorded at defined stages",
    },
    {
      pain: "Machine breakdowns keep surprising us.",
      answer: "Machine/asset tracking with maintenance schedules",
    },
    {
      pain: "Finished goods stock and sales records disagree.",
      answer: "Finished goods inventory connected to sales",
    },
  ],
  systems: [
    {
      name: "Raw Material Inventory",
      description:
        "Materials, batches, costs, issues to production and alerts.",
    },
    {
      name: "Bill of Materials (BOM)",
      description:
        "Standard recipes per product: materials, quantities, expected yield.",
    },
    {
      name: "Production Planning",
      description:
        "Runs planned against orders, capacity and material stock.",
    },
    {
      name: "Production Batches",
      description:
        "Each run recorded: inputs, outputs, waste, downtime, crew.",
    },
    {
      name: "Waste Tracking",
      description:
        "Scrap and rejects recorded with reasons and cost.",
    },
    {
      name: "Finished Goods Inventory",
      description:
        "Output into stock by product and batch, through to dispatch.",
    },
    {
      name: "Quality Checks",
      description:
        "Inspection points with pass/fail records and traceability.",
    },
    {
      name: "Procurement & Suppliers",
      description:
        "Purchase orders, supplier prices, deliveries and balances.",
    },
    {
      name: "Machine & Asset Tracking",
      description:
        "Machines, maintenance schedules, downtime and repair costs.",
    },
    {
      name: "Staff Management",
      description:
        "Shifts, attendance, roles and floor accountability.",
    },
    {
      name: "Sales & Invoicing",
      description:
        "Orders, dispatches, invoices and payment tracking.",
    },
    {
      name: "Accounting & Profitability",
      description:
        "Costs against revenue — per product, batch and customer.",
    },
    {
      name: "Management Dashboard",
      description:
        "Output, yield, waste, downtime and margins at a glance.",
    },
  ],
  featured: {
    name: "Batch Production & Costing",
    intro:
      "Every production run recorded as it happens — so yield, waste and true cost per unit are facts, not estimates.",
    features: [
      "BOM per product defining expected inputs and yield",
      "Materials issued to each batch, recorded at real cost",
      "Actual output vs expected yield, per run",
      "Waste and rejects captured with reasons",
      "Downtime logged against machines and causes",
      "Labour and overhead allocated per batch",
      "True cost per unit, batch by batch",
      "Traceability: which materials went into which products",
    ],
  },
  workflow: {
    title: "A production run, fully recorded",
    steps: [
      { label: "Plan", detail: "Run scheduled against orders and stock" },
      { label: "Issue materials", detail: "Recorded out of stores at cost" },
      { label: "Produce", detail: "Output, waste and downtime captured" },
      { label: "Quality check", detail: "Inspected before stock-in" },
      { label: "Stock finished goods", detail: "Into inventory by batch" },
      { label: "Dispatch & invoice", detail: "Sold and billed" },
      { label: "Cost & margin", detail: "Known per batch, not per year" },
    ],
  },
  dashboard: {
    title: "Factory Dashboard",
    stats: [
      { label: "Output this week", value: "12,400 units" },
      { label: "Avg. yield", value: "96.2%", tone: "accent" },
      { label: "Waste cost", value: "₦214K", tone: "warn" },
      { label: "Downtime", value: "9.5 hrs", tone: "warn" },
      { label: "Margin (top product)", value: "38%", tone: "accent" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. materials + batch costing)",
    focusedRange: "From ₦1.5M",
    completeLabel: "Complete manufacturing system",
    completeRange: "₦5M – ₦15M+",
    note: "Most factories start with material control and batch costing, then extend to planning and quality.",
    modules: [
      { name: "Raw Material Inventory", from: "From ₦1M" },
      { name: "Production Batches & BOM Costing", from: "From ₦1.5M" },
      { name: "Finished Goods & Dispatch", from: "From ₦750K" },
      { name: "Quality Checks", from: "From ₦750K" },
      { name: "Procurement & Suppliers", from: "From ₦750K" },
      { name: "Staff & Shift Management", from: "From ₦500K" },
    ],
  },
  faqs: [
    {
      question: "Our floor staff use paper. How do records get in?",
      answer:
        "Batch sheets can be entered by a supervisor at shift end from a phone or terminal — or captured live where connectivity allows. We design entry around your floor, not the other way round.",
    },
    {
      question: "Can it trace which raw material batch went into which product?",
      answer:
        "Yes. Batch-level traceability links supplier deliveries through production runs to finished goods — essential when a quality issue needs isolating.",
    },
    {
      question: "We make multiple products on shared lines. Does costing still work?",
      answer:
        "Yes. Each run is costed on its own inputs, labour and allocated overhead, so shared lines don't blur product margins.",
    },
    {
      question: "Does it integrate with our accounting software?",
      answer:
        "Where you use external accounting tools, we can integrate or export cleanly. Many clients run day-to-day operational accounting inside the system and hand summaries to their accountants.",
    },
    {
      question: "How disruptive is implementation to production?",
      answer:
        "We implement in phases, starting alongside your current process rather than replacing it overnight. Production never stops for software.",
    },
  ],
  seo: {
    title: "Manufacturing Management Software in Nigeria — Batches, BOM & Costing",
    description:
      "Custom manufacturing systems in Nigeria: raw material control, bills of materials, production batches, waste and downtime tracking, quality checks and true unit costing.",
  },
};
