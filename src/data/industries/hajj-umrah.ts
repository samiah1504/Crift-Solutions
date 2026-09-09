import type { Industry } from "../types";

export const hajjUmrah: Industry = {
  slug: "hajj-umrah",
  name: "Hajj & Umrah Services",
  shortName: "Hajj & Umrah",
  cardHook:
    "Pilgrims, packages, payments, visas, groups and accommodation — organised end to end.",
  hero: {
    headline:
      "Managing hundreds of pilgrims shouldn't mean managing hundreds of WhatsApp chats.",
    subheadline:
      "Registration, payments, passports, visas, groups, hotels and flights — one system that knows exactly where every pilgrim stands.",
  },
  understanding:
    "Every season the same storm: passports arriving in batches, instalment payments across bank transfers and cash, visa statuses that change daily, room allocations drawn on paper, and pilgrims (and their families) calling to ask the same questions. Your team works around the clock — mostly answering questions a system could answer, and re-checking lists a system could keep. The season is intense by nature. The chaos is optional.",
  problems: [
    {
      pain: "I can't say instantly who has fully paid and who still owes.",
      answer: "Payment tracking with instalments, balances and receipts",
    },
    {
      pain: "Passport and visa statuses live in piles and spreadsheets.",
      answer: "Document and visa tracking per pilgrim",
    },
    {
      pain: "Grouping pilgrims and allocating rooms is a paper nightmare.",
      answer: "Group management and room allocation",
    },
    {
      pain: "Pilgrims and families call all day asking for the same updates.",
      answer: "Pilgrim portal and automatic status notifications",
    },
    {
      pain: "Each package has different inclusions and prices we track by memory.",
      answer: "Package management with inclusions and pricing",
    },
    {
      pain: "Flight and hotel details change and someone always misses the update.",
      answer: "Centralised travel information pushed to every pilgrim",
    },
  ],
  systems: [
    {
      name: "Pilgrim Registration",
      description:
        "Full pilgrim records: bio-data, next of kin, medical notes, package.",
    },
    {
      name: "Passport & Document Management",
      description:
        "Passports, photos and documents tracked: received, processing, ready.",
    },
    {
      name: "Visa Tracking",
      description:
        "Visa status per pilgrim from application to issued.",
    },
    {
      name: "Package Management",
      description:
        "Packages with inclusions, prices and enrolled pilgrims.",
    },
    {
      name: "Payment Tracking & Instalments",
      description:
        "Payments and instalment plans with balances and automatic receipts.",
    },
    {
      name: "Group Management",
      description:
        "Pilgrims organised into groups with leaders and schedules.",
    },
    {
      name: "Room Allocation",
      description:
        "Hotel rooms allocated by group, gender and family — printable lists.",
    },
    {
      name: "Flight & Hotel Information",
      description:
        "Travel details managed centrally and shared reliably.",
    },
    {
      name: "Bus Allocation",
      description:
        "Ground transport assignments per group and movement.",
    },
    {
      name: "Communication",
      description:
        "Announcements and updates by SMS or WhatsApp to all or per group.",
    },
    {
      name: "Pilgrim Portal",
      description:
        "Pilgrims check their own status: payments, documents, visa, group, hotel.",
    },
    {
      name: "Staff Management",
      description:
        "Season staff and group leaders with roles and responsibilities.",
    },
    {
      name: "Management Dashboard",
      description:
        "Registrations, collections, visa progress and allocations at a glance.",
    },
  ],
  featured: {
    name: "Pilgrim Management System",
    intro:
      "One record per pilgrim, from registration to return — payments, documents, visa, group, room and flight, all in one place.",
    features: [
      "Complete pilgrim profile with package and next of kin",
      "Instalment payment plans with balances and receipts",
      "Document checklist per pilgrim: passport, photos, vaccination",
      "Visa status tracking across the whole manifest",
      "Group assignment with leaders and contact lists",
      "Room and bus allocation, printable per hotel and movement",
      "Automatic notifications: payment received, visa issued, travel updates",
      "Season dashboard: registered, paid, documented, visa-ready",
    ],
  },
  workflow: {
    title: "A pilgrim's journey through your operation",
    steps: [
      { label: "Registration", detail: "Profile created, package selected" },
      { label: "Payment", detail: "Instalments tracked to fully paid" },
      { label: "Documentation", detail: "Passport and documents collected" },
      { label: "Visa", detail: "Application tracked to issued" },
      { label: "Group assignment", detail: "Group, leader and contacts set" },
      { label: "Hotel", detail: "Room allocated" },
      { label: "Transport", detail: "Flights and buses assigned" },
      { label: "Departure", detail: "Manifest complete, everyone informed" },
      { label: "Return", detail: "Season closed with full records" },
    ],
  },
  portal: {
    name: "Pilgrim Portal",
    audience: "pilgrims",
    features: [
      "Payment status, balance and receipts",
      "Document checklist: what's received, what's pending",
      "Visa status",
      "Group, hotel and room details",
      "Flight information and updates",
      "Announcements from the operator",
    ],
  },
  dashboard: {
    title: "Season Dashboard",
    stats: [
      { label: "Registered pilgrims", value: "418" },
      { label: "Fully paid", value: "301", tone: "accent" },
      { label: "Outstanding", value: "₦86M", tone: "warn" },
      { label: "Visas issued", value: "352 / 418" },
      { label: "Rooms allocated", value: "96%" },
    ],
  },
  pricing: {
    focusedLabel: "Focused modules (e.g. registration + payments)",
    focusedRange: "From ₦750K",
    completeLabel: "Complete pilgrim management platform",
    completeRange: "₦3M – ₦12M+",
    note: "Built before the season, the system pays for itself in the first busy week.",
    modules: [
      { name: "Pilgrim Registration & Records", from: "From ₦750K" },
      { name: "Payments & Instalments", from: "From ₦750K" },
      { name: "Passport, Document & Visa Tracking", from: "From ₦750K" },
      { name: "Groups, Hotels & Room Allocation", from: "From ₦1M" },
      { name: "Communication & Notifications", from: "From ₦500K" },
      { name: "Pilgrim Portal", from: "From ₦1M" },
    ],
  },
  faqs: [
    {
      question: "Can it handle instalment payments in cash and transfer?",
      answer:
        "Yes. Every payment — cash, transfer or POS — is recorded against the pilgrim with an automatic receipt, and balances update instantly across the manifest.",
    },
    {
      question: "Our team changes every season. Is that a problem?",
      answer:
        "It's a reason for the system. Season staff get role-based accounts, the process lives in the system rather than in veterans' heads, and records carry over season to season.",
    },
    {
      question: "Can pilgrims' families check status on their behalf?",
      answer:
        "The portal login can be shared by the pilgrim with family, and notifications can go to a next-of-kin number as well — so your phones stop ringing with the same questions.",
    },
    {
      question: "Does it work for both Hajj and Umrah operations?",
      answer:
        "Yes. Packages, group sizes and timelines differ, but the workflow — register, pay, document, visa, group, travel — is the same engine, configured per operation.",
    },
    {
      question: "What about NAHCON and regulatory documentation?",
      answer:
        "The system keeps clean, exportable records of pilgrims, payments and documents, which makes preparing regulatory submissions far easier. We build exports to match the formats you're required to produce.",
    },
  ],
  seo: {
    title: "Hajj & Umrah Management Software in Nigeria — Pilgrims, Payments & Visas",
    description:
      "Custom pilgrim management systems for Nigerian Hajj and Umrah operators: registration, instalment payments, passports and visas, groups, room allocation, flights and pilgrim portals.",
  },
};
