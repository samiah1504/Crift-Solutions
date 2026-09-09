import type { Industry } from "../types";

export const construction: Industry = {
  slug: "construction",
  name: "Construction",
  shortName: "Construction",
  cardHook:
    "Sites, materials, contractors, billing and progress — visible without visiting every site.",
  hero: {
    headline:
      "Know what's happening on every project without being everywhere.",
    subheadline:
      "Site progress, materials, contractors, purchase orders, client billing and project profitability — managed from one system instead of site visits and phone calls.",
  },
  understanding:
    "Materials leave the store faster than the work explains. Site engineers report progress by phone, and the picture you get depends on who you ask. Contractors request payments against milestones nobody can verify precisely. Client billing lags behind actual work done. By the time a project closes, its true cost is an archaeology exercise. Construction rewards control — and control at a distance needs a system.",
  problems: [
    {
      pain: "Materials disappear between the store and the site.",
      answer: "Material inventory with issue records per site and person",
    },
    {
      pain: "I only know site progress when I physically visit.",
      answer: "Site reports with photos, updated from the field",
    },
    {
      pain: "Contractor payment requests are hard to verify.",
      answer: "Contractor management with milestones and payment history",
    },
    {
      pain: "Project expenses scatter across cash, transfers and IOUs.",
      answer: "Project expense tracking against budget lines",
    },
    {
      pain: "Client billing falls behind work completed.",
      answer: "Progress-linked client billing and payment tracking",
    },
    {
      pain: "I can't tell if a project made money until long after it ends.",
      answer: "Live project profitability: value vs committed vs spent",
    },
  ],
  systems: [
    {
      name: "Project Management",
      description:
        "Projects with phases, milestones, budgets and timelines.",
    },
    {
      name: "Site Management",
      description:
        "Per-site activity, staffing, materials and daily reports.",
    },
    {
      name: "Staff Management",
      description:
        "Engineers, supervisors and workers — roles, sites and attendance.",
    },
    {
      name: "Contractor Management",
      description:
        "Subcontractors, scopes, milestones, certifications and payments.",
    },
    {
      name: "Material Inventory",
      description:
        "Store stock, site issues, returns and reconciliation.",
    },
    {
      name: "Procurement & Purchase Orders",
      description:
        "Requests, approvals, POs, supplier prices and deliveries.",
    },
    {
      name: "Expense Management",
      description:
        "Every project expense recorded against its budget line.",
    },
    {
      name: "Client Billing & Invoicing",
      description:
        "Valuations, invoices, certificates and payment tracking.",
    },
    {
      name: "Task Management",
      description:
        "Site tasks with owners and deadlines.",
    },
    {
      name: "Site Reports",
      description:
        "Daily/weekly reports with photos, weather, manpower and issues.",
    },
    {
      name: "Document Management",
      description:
        "Drawings, contracts, approvals and certificates per project.",
    },
    {
      name: "Project Profitability",
      description:
        "Contract value vs committed costs vs actual spend, live.",
    },
    {
      name: "Management Dashboard",
      description:
        "All projects: progress, spend, billing and issues at a glance.",
    },
  ],
  featured: {
    name: "Material Control System",
    intro:
      "The single biggest leak on most sites, closed: every bag, rod and litre tracked from purchase to use.",
    features: [
      "Central store inventory with unit costs",
      "Material requests from site, approved before release",
      "Issues recorded: what, how much, which site, who collected",
      "Site-level stock and consumption records",
      "Returns and transfers between sites",
      "Reconciliation of purchased vs issued vs work done",
      "Low-stock alerts before work stops",
      "Material cost per project fed into profitability",
    ],
  },
  workflow: {
    title: "A project under control",
    steps: [
      { label: "Contract", detail: "Scope, value and budget set up" },
      { label: "Planning", detail: "Phases, milestones and material plans" },
      { label: "Procurement", detail: "POs raised and deliveries tracked" },
      { label: "Site work", detail: "Progress and materials recorded daily" },
      { label: "Inspection", detail: "Milestones verified before payment" },
      { label: "Progress", detail: "Owner sees every site from anywhere" },
      { label: "Billing", detail: "Client invoiced as work completes" },
      { label: "Completion", detail: "Handover with true final costs" },
    ],
  },
  dashboard: {
    title: "Projects Dashboard",
    stats: [
      { label: "Active projects", value: "5" },
      { label: "Contract value", value: "₦840M", tone: "accent" },
      { label: "Spend to date", value: "₦512M" },
      { label: "Unbilled work", value: "₦63M", tone: "warn" },
      { label: "Open site issues", value: "11", tone: "warn" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. materials + expenses)",
    focusedRange: "From ₦1M",
    completeLabel: "Complete construction management system",
    completeRange: "₦3M – ₦15M+",
    note: "Material control plus project expenses is the fastest route to visible savings.",
    modules: [
      { name: "Material Inventory & Control", from: "From ₦1M" },
      { name: "Project & Site Management", from: "From ₦1M" },
      { name: "Procurement & Purchase Orders", from: "From ₦750K" },
      { name: "Expenses & Project Accounting", from: "From ₦750K" },
      { name: "Client Billing & Invoicing", from: "From ₦750K" },
      { name: "Contractor & Staff Management", from: "From ₦500K" },
    ],
  },
  faqs: [
    {
      question: "Our sites have poor connectivity. Can field staff still report?",
      answer:
        "Site updates are designed for phones and can be entered when connectivity returns. The system fits field conditions rather than assuming an office.",
    },
    {
      question: "Can it track subcontractors as well as our own workers?",
      answer:
        "Yes. Subcontractors are managed with scopes, milestone-based payments and history, separate from payroll staff but inside the same project view.",
    },
    {
      question: "How does client billing work for milestone projects?",
      answer:
        "Work completed feeds valuations, invoices are generated per milestone or certificate, and client payments are tracked against them — so billing keeps pace with the site.",
    },
    {
      question: "We run projects for multiple clients simultaneously. Does it separate them?",
      answer:
        "Every project is ring-fenced: its own budget, materials, expenses, billing and profitability — while you see the whole portfolio in one dashboard.",
    },
    {
      question: "Can we start with material control only?",
      answer:
        "Yes, and many builders should — it targets the biggest leak first. Project management, billing and profitability can be added in later phases.",
    },
  ],
  seo: {
    title: "Construction Project Management Software in Nigeria",
    description:
      "Custom construction management systems in Nigeria: site reports, material control, contractor management, purchase orders, client billing and live project profitability.",
  },
};
