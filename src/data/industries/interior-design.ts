import type { Industry } from "../types";

export const interiorDesign: Industry = {
  slug: "interior-design",
  name: "Interior Design",
  shortName: "Interior Design",
  cardHook:
    "Clients, projects, procurement, vendors, payments and installation — every beautiful space, properly managed.",
  hero: {
    headline: "Your interior design business is more than beautiful spaces.",
    subheadline:
      "Manage the clients, projects, designs, procurement, vendors, materials, payments and installations behind every beautiful space.",
  },
  understanding:
    "Behind every finished room is a trail of approvals, purchases, vendor promises, artisan schedules and part-payments. Client changes arrive by voice note. Procurement receipts live in pockets. When a project closes, you sense whether it made money — but between vendor costs, logistics, artisan fees and that fabric that was reordered twice, you can't prove it. Design is your craft. The project around the design is a business — and it deserves a system.",
  problems: [
    {
      pain: "I can't tell which project is actually profitable.",
      answer: "Project profitability with real costs against project value",
    },
    {
      pain: "Client approvals happen in chats and get disputed later.",
      answer: "Design approval workflow with a record of what was approved",
    },
    {
      pain: "Procurement is receipts in pockets and transfers I half-remember.",
      answer: "Procurement tracking per project with budgets",
    },
    {
      pain: "Vendors and artisans promise dates and quietly slip.",
      answer: "Vendor and artisan management with delivery tracking",
    },
    {
      pain: "Clients call constantly asking what's happening with their project.",
      answer: "Client portal with progress, approvals and payments",
    },
    {
      pain: "Part-payments across projects blur into one bank balance.",
      answer: "Project accounting separating each project's money",
    },
  ],
  systems: [
    {
      name: "Client Management",
      description:
        "Clients, briefs, preferences, communications and history.",
    },
    {
      name: "Project Management",
      description:
        "Every project with stages, timelines, tasks and status.",
    },
    {
      name: "Design Approval",
      description:
        "Concepts and designs shared, revised and formally approved.",
    },
    {
      name: "Quotation & Invoicing",
      description:
        "Professional quotations, invoices and receipts per project.",
    },
    {
      name: "Project Accounting",
      description:
        "Each project's income and costs ring-fenced and visible.",
    },
    {
      name: "Procurement",
      description:
        "Items to buy, budgets, orders, deliveries and receipts per project.",
    },
    {
      name: "Supplier & Vendor Management",
      description:
        "Vendors, prices, orders, balances and reliability history.",
    },
    {
      name: "Inventory",
      description:
        "Materials and items in store, assigned to projects, or awaiting installation.",
    },
    {
      name: "Staff & Artisan Management",
      description:
        "Designers, project staff and artisans with assignments and schedules.",
    },
    {
      name: "Task Management",
      description:
        "Who is doing what, by when, across every active project.",
    },
    {
      name: "Delivery & Installation",
      description:
        "Deliveries scheduled, installations planned and confirmed complete.",
    },
    {
      name: "Client Portal",
      description:
        "Clients see progress, designs, approvals, payments and dates.",
    },
    {
      name: "Project Dashboard",
      description:
        "All projects: stage, value, collected, spent and margin.",
    },
  ],
  featured: {
    name: "Project Profitability Management",
    intro:
      "The financial truth of every project, live — not reconstructed months after handover.",
    features: [
      "Project value from approved quotation",
      "Payments received and outstanding balance",
      "Every project expense captured: procurement, logistics, artisans",
      "Supplier costs tracked against procurement budgets",
      "Estimated profit at quotation vs actual profit as costs land",
      "Alerts when spending approaches budget lines",
      "Margin comparison across projects and client types",
      "Clean project financial summary at handover",
    ],
  },
  workflow: {
    title: "A project, from brief to handover",
    steps: [
      { label: "Client", detail: "Brief captured with scope and budget" },
      { label: "Concept", detail: "Direction agreed with the client" },
      { label: "Design", detail: "Detailed designs prepared" },
      { label: "Approval", detail: "Formally approved — on record" },
      { label: "Quotation", detail: "Priced, sent, accepted" },
      { label: "Procurement", detail: "Items ordered against budget" },
      { label: "Delivery", detail: "Items received and checked" },
      { label: "Installation", detail: "Scheduled and executed" },
      { label: "Completion", detail: "Handover with full financial picture" },
    ],
  },
  portal: {
    name: "Client Portal",
    audience: "clients",
    features: [
      "Project progress and current stage",
      "Designs shared for review",
      "Approvals given — with a record",
      "Payments made and balance due",
      "Procurement status of key items",
      "Installation dates",
      "Project documents in one place",
    ],
  },
  dashboard: {
    title: "Studio Dashboard",
    stats: [
      { label: "Active projects", value: "7" },
      { label: "Total project value", value: "₦96M", tone: "accent" },
      { label: "Outstanding from clients", value: "₦18.5M", tone: "warn" },
      { label: "Procurement in transit", value: "23 items" },
      { label: "Avg. project margin", value: "27%", tone: "accent" },
    ],
  },
  pricing: {
    focusedLabel: "Individual systems (e.g. projects + quotations)",
    focusedRange: "From ₦500K",
    completeLabel: "Complete studio system",
    completeRange: "₦3M – ₦10M+",
    note: "Project management with profitability is the most common starting point for studios.",
    modules: [
      { name: "Client Management", from: "From ₦500K" },
      { name: "Project Management", from: "From ₦750K" },
      { name: "Procurement & Suppliers", from: "From ₦750K" },
      { name: "Quotation & Invoicing", from: "From ₦500K" },
      { name: "Staff & Artisan Management", from: "From ₦500K" },
      { name: "Project Profitability", from: "From ₦750K" },
    ],
  },
  faqs: [
    {
      question: "Every project we do is different. Can a system handle that?",
      answer:
        "Custom projects are exactly what project-based systems are for. Stages, budgets and procurement adapt per project — what stays constant is that everything is captured and visible.",
    },
    {
      question: "Can clients approve designs through the system?",
      answer:
        "Yes. Designs are shared in the portal, clients comment and approve, and the approval is recorded — which protects you when 'but I never approved that' comes up later.",
    },
    {
      question: "We work with external artisans and vendors. How do they fit?",
      answer:
        "Vendors and artisans are managed inside the system: assignments, agreed costs, delivery dates and reliability history. They don't need system access for you to track them.",
    },
    {
      question: "Can we start with just profitability tracking?",
      answer:
        "Yes — projects, quotations, payments and expenses gives you the profitability picture first. Procurement, portals and inventory can join in later phases.",
    },
    {
      question: "Does it handle both residential and commercial projects?",
      answer:
        "Yes. The workflow is configurable per project type, and reporting can split residential from commercial work.",
    },
  ],
  seo: {
    title: "Interior Design Project Management Software in Nigeria",
    description:
      "Custom systems for Nigerian interior design studios: project management, client approvals, procurement, vendor tracking, project profitability and client portals.",
  },
};
