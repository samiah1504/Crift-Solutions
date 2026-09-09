import type { Industry } from "../types";

export const fashionHouses: Industry = {
  slug: "fashion-houses",
  name: "Fashion Houses",
  shortName: "Fashion Houses",
  cardHook:
    "Orders, measurements, deposits, tailors and fittings — tracked from first sketch to delivery.",
  hero: {
    headline:
      "Stop managing your fashion business from WhatsApp, notebooks and memory.",
    subheadline:
      "Customer measurements, orders, deposits, fabric, tailor assignments, fittings and deliveries — one system that knows the status of every single outfit.",
  },
  understanding:
    "A client's measurements are in one notebook, her deposit in a chat, her event date in your head. Three tailors are working, but you can't say precisely which orders are cut, sewn, or waiting for fitting. Deadlines creep up silently until a wedding is five days away and the aso-ebi isn't finished. Fashion is craft — but delivering it on time, at a profit, is operations.",
  problems: [
    {
      pain: "I don't know which orders are ready and which are in trouble.",
      answer: "Production & order tracking with a status for every outfit",
    },
    {
      pain: "Measurements are scattered across notebooks and chats.",
      answer: "Customer profiles with saved, versioned measurements",
    },
    {
      pain: "Clients pay deposits and I lose track of balances.",
      answer: "Deposits and balance tracking per order",
    },
    {
      pain: "Fabric gets bought, used and 'finished' with no records.",
      answer: "Fabric and material tracking against orders",
    },
    {
      pain: "I can't tell which tailor is working on what — or who is slow.",
      answer: "Tailor assignment with workloads and completion history",
    },
    {
      pain: "Event deadlines sneak up on us until it's panic.",
      answer: "Deadline alerts and a delivery calendar",
    },
  ],
  systems: [
    {
      name: "Customer Management",
      description:
        "Clients, contacts, order history, preferences and events.",
    },
    {
      name: "Measurements",
      description:
        "Saved measurement profiles per client — updated, never lost.",
    },
    {
      name: "Order Management",
      description:
        "Every outfit as an order with style, fabric, deadline and status.",
    },
    {
      name: "Deposits & Balances",
      description:
        "Part-payments recorded; balances chased before delivery, not after.",
    },
    {
      name: "Fabric / Material Tracking",
      description:
        "Fabric in stock, fabric assigned to orders, fabric used.",
    },
    {
      name: "Production Tracking",
      description:
        "Cutting, sewing, finishing — each stage recorded per order.",
    },
    {
      name: "Tailor Assignment",
      description:
        "Who is sewing what, workloads and turnaround times.",
    },
    {
      name: "Fittings & Alterations",
      description:
        "Fitting appointments and alteration requests tracked to done.",
    },
    {
      name: "Delivery Management",
      description:
        "Ready orders, delivery dates and confirmed handovers.",
    },
    {
      name: "Staff Management",
      description:
        "Tailors and staff — attendance, assignments and performance.",
    },
    {
      name: "Invoicing & Receipts",
      description:
        "Professional invoices and receipts for every order and deposit.",
    },
    {
      name: "Accounting",
      description:
        "Income, fabric costs, tailor payments and actual profit per order.",
    },
    {
      name: "Customer Notifications",
      description:
        "Automatic updates: order confirmed, ready for fitting, ready for pickup.",
    },
  ],
  featured: {
    name: "Fashion Production & Order Tracking",
    intro:
      "One screen that answers the question you ask every morning: where is every order, and what needs attention today?",
    features: [
      "Every order with client, style, fabric, deadline and current stage",
      "Production stages: cutting → sewing → finishing → fitting → done",
      "Tailor assignment per order with workload view",
      "Deadline alerts days before an event, not the morning of",
      "Fitting schedule and alteration tracking",
      "Deposits and outstanding balances per order",
      "Client notified automatically at key stages",
      "Order profitability: price vs fabric, tailoring and overhead costs",
    ],
  },
  workflow: {
    title: "One outfit, from order to delivery",
    steps: [
      { label: "Order", detail: "Style, fabric, price and deadline agreed" },
      { label: "Measurement", detail: "Taken once, saved to the client's profile" },
      { label: "Design", detail: "Sketch or reference attached to the order" },
      { label: "Cutting", detail: "Fabric assigned and cut — stage recorded" },
      { label: "Sewing", detail: "Assigned tailor, progress visible" },
      { label: "Fitting", detail: "Scheduled; client notified automatically" },
      { label: "Alteration", detail: "Adjustments tracked to completion" },
      { label: "Completed", detail: "Balance settled, receipt issued" },
      { label: "Delivery", detail: "Handover confirmed — on time" },
    ],
  },
  dashboard: {
    title: "Fashion House Dashboard",
    stats: [
      { label: "Active orders", value: "34" },
      { label: "Due this week", value: "8", tone: "warn" },
      { label: "In sewing", value: "15" },
      { label: "Awaiting fitting", value: "6" },
      { label: "Outstanding balances", value: "₦1.9M", tone: "warn" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. orders + measurements)",
    focusedRange: "From ₦500K",
    completeLabel: "Complete fashion house system",
    completeRange: "₦2M – ₦7M+",
    note: "Start with order tracking and measurements; add production, fabric and accounting as you grow.",
    modules: [
      { name: "Orders & Measurements", from: "From ₦500K" },
      { name: "Production & Tailor Tracking", from: "From ₦750K" },
      { name: "Deposits, Balances & Invoicing", from: "From ₦500K" },
      { name: "Fabric / Material Tracking", from: "From ₦500K" },
      { name: "Customer Management", from: "From ₦500K" },
      { name: "Staff Management", from: "From ₦500K" },
    ],
  },
  faqs: [
    {
      question: "My tailors are not computer people. Will this work?",
      answer:
        "Tailors only need to update the stage of the orders assigned to them — a few taps on a phone. Everything else is designed for you and your front-desk staff, and training is part of implementation.",
    },
    {
      question: "Can it handle aso-ebi and group orders?",
      answer:
        "Yes. Group orders link many outfits under one event, each with its own measurements, status and balance, so a wedding party of thirty is a list — not chaos.",
    },
    {
      question: "Can clients see their order status?",
      answer:
        "You can enable automatic notifications at key stages, or a simple client view showing order status, fittings and balance — you decide how much visibility to give.",
    },
    {
      question: "Do I need all of these modules?",
      answer:
        "No. Most fashion houses start with orders, measurements and balances. Production tracking, fabric and accounting join later, and everything connects to what you already have.",
    },
    {
      question: "Will it tell me if an order is actually profitable?",
      answer:
        "Yes — record the price, fabric cost and tailoring cost, and the system shows margin per order and per client, so you can see which work is worth taking.",
    },
  ],
  seo: {
    title: "Fashion Business Management Software in Nigeria — Orders, Measurements & Production",
    description:
      "Custom systems for Nigerian fashion houses: order tracking, client measurements, deposits and balances, tailor assignment, fittings, fabric tracking and profitability — out of WhatsApp, into one system.",
  },
};
