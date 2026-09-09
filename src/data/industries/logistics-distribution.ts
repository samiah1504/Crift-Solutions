import type { Industry } from "../types";

export const logisticsDistribution: Industry = {
  slug: "logistics-distribution",
  name: "Logistics & Distribution",
  shortName: "Logistics",
  cardHook:
    "Orders, dispatch, drivers, vehicles and proof of delivery — every movement accounted for.",
  hero: {
    headline:
      "Know where every order is, who is handling it and what it is costing you.",
    subheadline:
      "Order intake, dispatch, drivers, vehicles, warehouse stock and proof of delivery — one system tracking every movement from pickup to delivered.",
  },
  understanding:
    "Customers call asking where their delivery is, and the honest answer is 'let me call the driver'. Fuel money goes out in cash with no link to trips. Vehicles break down without warning because service schedules live nowhere. Proof of delivery is a signature on a waybill that may or may not make it back to the office. Margins in logistics are thin — they survive only where every trip, litre and naira is accounted for.",
  problems: [
    {
      pain: "‘Where is my delivery?’ means calling the driver and hoping.",
      answer: "Delivery tracking with live status per order",
    },
    {
      pain: "Fuel and trip expenses disappear into cash advances.",
      answer: "Trip expense tracking per vehicle and driver",
    },
    {
      pain: "Waybills and PODs get lost between the field and the office.",
      answer: "Digital proof of delivery with photos and signatures",
    },
    {
      pain: "Vehicle maintenance is reactive — breakdowns surprise us.",
      answer: "Vehicle management with service schedules and history",
    },
    {
      pain: "I can't tell which routes or clients are profitable.",
      answer: "Costing per trip, route and customer",
    },
    {
      pain: "Warehouse stock counts never match the records.",
      answer: "Warehouse and inventory management with movement logs",
    },
  ],
  systems: [
    {
      name: "Order Management",
      description:
        "Delivery orders captured with pickup, destination and charges.",
    },
    {
      name: "Dispatch Management",
      description:
        "Orders assigned to drivers and vehicles, with schedules.",
    },
    {
      name: "Driver Management",
      description:
        "Drivers, licences, assignments, performance and history.",
    },
    {
      name: "Vehicle Management",
      description:
        "Fleet records, documents, service schedules and costs.",
    },
    {
      name: "Delivery Tracking",
      description:
        "Status per order: assigned, picked up, in transit, delivered.",
    },
    {
      name: "Proof of Delivery",
      description:
        "Photos, signatures and timestamps captured at handover.",
    },
    {
      name: "Warehouse & Inventory",
      description:
        "Goods received, stored, picked and dispatched with full logs.",
    },
    {
      name: "Route Management",
      description:
        "Routes, schedules and per-route cost and revenue.",
    },
    {
      name: "Customer Management",
      description:
        "Clients, rates, volumes, balances and history.",
    },
    {
      name: "Invoicing & Payment Tracking",
      description:
        "Invoices per delivery or per period, with balances tracked.",
    },
    {
      name: "Expense Management",
      description:
        "Fuel, tolls, repairs and trip expenses tied to vehicles and trips.",
    },
    {
      name: "Staff Management",
      description:
        "Office and field staff with roles and accountability.",
    },
    {
      name: "Management Dashboard",
      description:
        "Deliveries, fleet, revenue and costs at a glance.",
    },
  ],
  featured: {
    name: "Dispatch & Delivery Tracking",
    intro:
      "From the moment an order lands to the moment it's signed for — every delivery visible, every handover proven.",
    features: [
      "Orders logged with pickup, drop-off, items and charges",
      "Dispatch board assigning orders to drivers and vehicles",
      "Status updates from the field: picked up, in transit, delivered",
      "Digital proof of delivery: photo, signature, timestamp",
      "Failed-delivery reasons captured for follow-up",
      "Customer notified automatically at key stages",
      "Per-trip costs recorded against revenue",
      "End-of-day report: delivered, pending, failed, collected",
    ],
  },
  workflow: {
    title: "One delivery, fully tracked",
    steps: [
      { label: "Order", detail: "Captured with charges and destination" },
      { label: "Dispatch", detail: "Driver and vehicle assigned" },
      { label: "Pickup", detail: "Confirmed with time and location" },
      { label: "In transit", detail: "Status visible to office and customer" },
      { label: "Delivered", detail: "POD captured: photo and signature" },
      { label: "Invoiced", detail: "Billed and tracked to payment" },
      { label: "Reconciled", detail: "Trip costs against trip revenue" },
    ],
  },
  dashboard: {
    title: "Operations Dashboard",
    stats: [
      { label: "Deliveries today", value: "142" },
      { label: "On-time rate", value: "93%", tone: "accent" },
      { label: "Vehicles active", value: "18 / 21" },
      { label: "Failed deliveries", value: "4", tone: "warn" },
      { label: "Unbilled deliveries", value: "₦2.7M", tone: "warn" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. dispatch + POD)",
    focusedRange: "From ₦1M",
    completeLabel: "Complete logistics platform",
    completeRange: "₦3M – ₦12M+",
    note: "Dispatch with proof of delivery is the highest-impact starting point for most operators.",
    modules: [
      { name: "Dispatch & Delivery Tracking", from: "From ₦1M" },
      { name: "Proof of Delivery", from: "From ₦500K" },
      { name: "Driver & Vehicle Management", from: "From ₦750K" },
      { name: "Warehouse & Inventory", from: "From ₦750K" },
      { name: "Invoicing & Payment Tracking", from: "From ₦500K" },
      { name: "Trip Expenses & Costing", from: "From ₦750K" },
    ],
  },
  faqs: [
    {
      question: "Do drivers need special devices?",
      answer:
        "No — drivers update trips and capture proof of delivery from ordinary Android phones. The field app is designed for speed and low data use.",
    },
    {
      question: "Can customers track their own deliveries?",
      answer:
        "You can enable customer notifications at each stage, or a tracking view where clients check status themselves — configured to how much visibility you want to give.",
    },
    {
      question: "We do both haulage and last-mile. Can one system handle both?",
      answer:
        "Yes. Order types, vehicles and pricing rules are configured per service line, while management sees the whole operation together.",
    },
    {
      question: "How does it help with fuel fraud?",
      answer:
        "Every trip records its expenses against the vehicle, driver and route. Patterns become visible quickly — the same route costing different amounts stops being invisible.",
    },
    {
      question: "Can it invoice corporate clients monthly?",
      answer:
        "Yes. Deliveries for account clients accumulate and generate a period invoice with a full delivery breakdown, and payments are tracked against it.",
    },
  ],
  seo: {
    title: "Logistics & Fleet Management Software in Nigeria",
    description:
      "Custom logistics systems for Nigerian operators: dispatch, delivery tracking, proof of delivery, driver and vehicle management, warehouse stock, invoicing and trip costing.",
  },
};
