import type { Industry } from "../types";

export const realEstate: Industry = {
  slug: "real-estate",
  name: "Real Estate",
  shortName: "Real Estate",
  cardHook:
    "Properties, clients, agents, inspections and payments — off WhatsApp, into one system.",
  hero: {
    headline: "Stop managing properties, clients and agents from WhatsApp.",
    subheadline:
      "Listings, leads, inspections, payments, commissions and documentation — one system that knows the status of every property and every client.",
  },
  understanding:
    "A serious buyer messaged three weeks ago and nobody followed up. Two agents are unknowingly marketing the same property to the same client. Payment for a plot is 'almost complete' but the exact balance depends on who you ask. Allocation letters and receipts live in folders, drawers and email threads. Real estate runs on trust — and trust runs on records you can produce instantly.",
  problems: [
    {
      pain: "Leads come in and quietly die because nobody follows up.",
      answer: "Lead management with assigned owners and follow-up reminders",
    },
    {
      pain: "I can't say exactly which properties are available, reserved or sold.",
      answer: "Property management with live status per unit",
    },
    {
      pain: "Client payment plans and balances are scattered across chats.",
      answer: "Payment tracking with instalments, balances and receipts",
    },
    {
      pain: "Agent commissions cause disputes because records are unclear.",
      answer: "Commission tracking tied to recorded sales",
    },
    {
      pain: "Documents — allocations, agreements, receipts — take days to find.",
      answer: "Document management attached to clients and properties",
    },
    {
      pain: "Rent renewals and tenant issues surprise us every time.",
      answer: "Tenant management with lease dates and reminders",
    },
  ],
  systems: [
    {
      name: "Property Management",
      description:
        "Every property and unit with status: available, reserved, sold, rented.",
    },
    {
      name: "Client CRM",
      description:
        "Clients, interests, conversations, offers and history.",
    },
    {
      name: "Lead Management",
      description:
        "Enquiries captured, assigned and followed up — none forgotten.",
    },
    {
      name: "Agent Management",
      description:
        "Agents, their leads, their sales and their performance.",
    },
    {
      name: "Property Listings",
      description:
        "Organised listings with photos, prices and details.",
    },
    {
      name: "Inspections",
      description:
        "Inspection scheduling, outcomes and follow-ups.",
    },
    {
      name: "Payment Tracking",
      description:
        "Full and instalment payments, balances and automatic receipts.",
    },
    {
      name: "Commission Management",
      description:
        "Commissions calculated from recorded sales — no disputes.",
    },
    {
      name: "Tenant & Landlord Management",
      description:
        "Leases, rent schedules, renewals and maintenance records.",
    },
    {
      name: "Documentation",
      description:
        "Allocation letters, agreements and receipts stored per client and property.",
    },
    {
      name: "Invoicing & Financial Management",
      description:
        "Income, expenses and balances across sales and rentals.",
    },
    {
      name: "Staff Management",
      description: "Team roles, tasks and accountability.",
    },
    {
      name: "Management Dashboard",
      description:
        "Inventory, sales pipeline, collections and commissions at a glance.",
    },
  ],
  featured: {
    name: "Sales Pipeline & Payment Tracking",
    intro:
      "From first enquiry to fully-paid and documented — every client moves through a visible pipeline, and every naira is accounted for.",
    features: [
      "Every lead captured with source and assigned agent",
      "Pipeline stages from enquiry to closed",
      "Inspection scheduling with outcomes recorded",
      "Offers and negotiated prices tracked",
      "Instalment plans with due dates and automatic reminders",
      "Payments recorded with receipts; balances always current",
      "Commission computed per sale, per agent",
      "Documentation checklist per transaction — nothing missed",
    ],
  },
  workflow: {
    title: "From lead to closed deal",
    steps: [
      { label: "Lead", detail: "Enquiry captured and assigned" },
      { label: "Qualification", detail: "Budget and interest confirmed" },
      { label: "Property match", detail: "Suitable units proposed" },
      { label: "Inspection", detail: "Scheduled, held, outcome recorded" },
      { label: "Negotiation", detail: "Offer and terms agreed" },
      { label: "Payment", detail: "Full or instalments, tracked to completion" },
      { label: "Documentation", detail: "Allocation and agreements issued" },
      { label: "Closed", detail: "Commission computed, records complete" },
    ],
  },
  portal: {
    name: "Client Portal",
    audience: "clients",
    features: [
      "Payment history and outstanding balance",
      "Instalment schedule and next due date",
      "Documents: receipts, allocation letters, agreements",
      "Status of their purchase or tenancy",
    ],
  },
  dashboard: {
    title: "Real Estate Dashboard",
    stats: [
      { label: "Available units", value: "48" },
      { label: "Active leads", value: "126" },
      { label: "Collections this month", value: "₦74M", tone: "accent" },
      { label: "Overdue instalments", value: "₦12.3M", tone: "warn" },
      { label: "Inspections this week", value: "19" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. leads + payments)",
    focusedRange: "From ₦750K",
    completeLabel: "Complete real estate system",
    completeRange: "₦750K – ₦10M+",
    note: "Scope varies widely between agencies, developers and property managers — we'll recommend what fits yours.",
    modules: [
      { name: "Lead & Client Management", from: "From ₦750K" },
      { name: "Property Inventory & Listings", from: "From ₦750K" },
      { name: "Payment & Instalment Tracking", from: "From ₦750K" },
      { name: "Commission Management", from: "From ₦500K" },
      { name: "Tenant & Landlord Management", from: "From ₦750K" },
      { name: "Documentation", from: "From ₦500K" },
    ],
  },
  faqs: [
    {
      question: "We're a developer selling estates on instalment plans. Does this fit?",
      answer:
        "Yes — instalment tracking is core: plans per client, due dates, reminders, part-payments and balances, with receipts generated automatically.",
    },
    {
      question: "Can agents use it in the field?",
      answer:
        "Yes. Agents update leads, inspections and statuses from their phones, and you see the pipeline live without asking for reports.",
    },
    {
      question: "Will it stop two agents selling the same unit?",
      answer:
        "Once a unit is reserved or sold, its status changes for everyone instantly. Double-selling comes from scattered records — a single live inventory removes the cause.",
    },
    {
      question: "We also manage rentals. Is that separate software?",
      answer:
        "No — tenant and landlord management, rent schedules and renewal reminders can be part of the same system, with rentals and sales reported separately.",
    },
    {
      question: "How do clients get their receipts and documents?",
      answer:
        "Receipts generate automatically on every payment, and a client portal can give buyers a secure view of their balance, schedule and documents.",
    },
  ],
  seo: {
    title: "Real Estate Management Software in Nigeria — Listings, Leads & Payments",
    description:
      "Custom real estate systems for Nigerian agencies and developers: property inventory, lead management, inspections, instalment payment tracking, commissions and client documentation.",
  },
};
