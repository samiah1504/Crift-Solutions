import type { Industry } from "../types";

export const foodProduction: Industry = {
  slug: "food-production",
  name: "Food & Raw Food Production",
  shortName: "Food Production",
  cardHook:
    "Raw materials, batches, costing and margins — know what each product really costs you.",
  hero: {
    headline: "Do you actually know what each product costs you to produce?",
    subheadline:
      "Raw materials, production batches, waste, packaging and labour — tracked so your prices are built on real costs, not guesswork.",
  },
  understanding:
    "You buy raw materials at prices that change every month. You produce in batches, lose some to waste, package, pay labour — and then sell at a price you set some time ago, based on costs from back then. When margins quietly shrink, you feel it in the account balance long before you can see it in any record. Food production businesses rarely die from bad products. They die from unknowingly selling below cost.",
  problems: [
    {
      pain: "Raw material prices keep changing and my selling price doesn't.",
      answer: "Live costing that recalculates unit cost with every purchase",
    },
    {
      pain: "I can't tell how much we lose to waste and spillage.",
      answer: "Waste tracking per batch with cost impact",
    },
    {
      pain: "I don't know which products actually make money.",
      answer: "Profit margin dashboard per product",
    },
    {
      pain: "Stock of raw materials runs out mid-production.",
      answer: "Raw material inventory with reorder alerts",
    },
    {
      pain: "Expiry dates are tracked by memory — until they aren't.",
      answer: "Expiry tracking with first-in-first-out alerts",
    },
    {
      pain: "Production output never quite matches what materials went in.",
      answer: "Batch records reconciling inputs against outputs",
    },
  ],
  systems: [
    {
      name: "Raw Material Inventory",
      description:
        "Materials in stock, purchase prices, usage and reorder alerts.",
    },
    {
      name: "Production Batches",
      description:
        "Each batch recorded: inputs, outputs, waste and yield.",
    },
    {
      name: "Costing & Pricing",
      description:
        "True cost per unit — materials, packaging, labour — against selling price.",
    },
    {
      name: "Finished Goods",
      description:
        "Finished stock by product, batch and location.",
    },
    {
      name: "Waste Tracking",
      description:
        "Spillage, spoilage and rejects recorded with their cost.",
    },
    {
      name: "Expiry Tracking",
      description:
        "Batch expiry dates with alerts before stock becomes loss.",
    },
    {
      name: "Supplier Management & Purchasing",
      description:
        "Supplier prices compared, orders tracked, balances known.",
    },
    {
      name: "Sales & Invoicing",
      description:
        "Sales to distributors, retailers and customers with receipts and balances.",
    },
    {
      name: "Financial Management",
      description:
        "Income, expenses and cash position across the operation.",
    },
    {
      name: "Profit Margin Dashboard",
      description:
        "Margin per product, updated as costs change.",
    },
    {
      name: "Staff Management",
      description:
        "Production staff, attendance, shifts and responsibilities.",
    },
  ],
  featured: {
    name: "Production Costing System",
    intro:
      "The system that answers the most dangerous question in food production — 'what does this actually cost us?' — with a number, not a feeling.",
    features: [
      "Recipe/formula per product: materials and quantities",
      "Material costs updated automatically from purchases",
      "Batch records: what went in, what came out",
      "Waste captured per batch and costed",
      "Packaging and labour included in unit cost",
      "Actual cost per unit vs selling price vs margin",
      "Alerts when a product's margin falls below your threshold",
      "History showing how costs have moved over time",
    ],
  },
  workflow: {
    title: "How the real cost per unit emerges",
    steps: [
      { label: "Raw material cost", detail: "From actual purchase prices" },
      { label: "Production cost", detail: "Batch inputs and yield" },
      { label: "Packaging", detail: "Per-unit packaging materials" },
      { label: "Labour", detail: "Production labour allocated" },
      { label: "Actual cost per unit", detail: "Calculated, not estimated" },
      { label: "vs selling price", detail: "Your real margin, product by product" },
    ],
  },
  dashboard: {
    title: "Production Dashboard",
    stats: [
      { label: "Batches this week", value: "23" },
      { label: "Avg. margin", value: "31%", tone: "accent" },
      { label: "Below-target margins", value: "2 products", tone: "warn" },
      { label: "Raw materials low", value: "5 items", tone: "warn" },
      { label: "Waste this month", value: "₦86K" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. inventory + costing)",
    focusedRange: "From ₦1M",
    completeLabel: "Complete production system",
    completeRange: "₦1M – ₦7M+",
    note: "Costing plus raw material inventory is the highest-impact starting point for most producers.",
    modules: [
      { name: "Raw Material Inventory", from: "From ₦750K" },
      { name: "Production Batches & Costing", from: "From ₦1M" },
      { name: "Waste & Expiry Tracking", from: "From ₦500K" },
      { name: "Sales & Invoicing", from: "From ₦500K" },
      { name: "Supplier Management & Purchasing", from: "From ₦750K" },
      { name: "Profit Margin Dashboard", from: "From ₦750K" },
    ],
  },
  faqs: [
    {
      question: "Our recipes are trade secrets. Who sees them?",
      answer:
        "Access is role-based. Formulas can be visible only to you and the people you authorise, while production staff see just the quantities for the batch in front of them.",
    },
    {
      question: "Prices of materials change weekly. Can the system keep up?",
      answer:
        "That's exactly what it's for. Every purchase updates material costs, and unit costs and margins recalculate — so you see margin erosion the week it starts, not at year end.",
    },
    {
      question: "We produce in a facility without constant internet. Is that a problem?",
      answer:
        "Batch records can be entered from a phone as work happens, or at end of day. We design the workflow around how and where your production actually runs.",
    },
    {
      question: "Can it handle both raw food (e.g. processing) and packaged products?",
      answer:
        "Yes. The batch and costing model works for processing raw food, packaging finished goods, or both stages in one operation.",
    },
    {
      question: "Do we need the full system at once?",
      answer:
        "No. Start with raw material inventory and costing — the money questions — and add sales, suppliers and staff modules as the operation grows.",
    },
  ],
  seo: {
    title: "Food Production Management Software in Nigeria — Costing, Batches & Inventory",
    description:
      "Custom systems for Nigerian food producers: raw material inventory, production batches, waste and expiry tracking, true unit costing and profit margin dashboards.",
  },
};
