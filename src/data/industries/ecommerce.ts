import type { Industry } from "../types";

export const ecommerce: Industry = {
  slug: "ecommerce",
  name: "E-commerce",
  shortName: "E-commerce",
  cardHook:
    "Orders, stock, payments, shipping and returns — the operations engine behind your store.",
  hero: {
    headline:
      "Your storefront takes orders. What runs everything after the order?",
    subheadline:
      "Order processing, inventory, payments, shipping, returns and supplier management — the back-office engine that keeps an online store honest and profitable.",
  },
  understanding:
    "The website works. The ads run. Orders come in. Then the real business starts: confirming payments, allocating stock, packing, shipping, chasing couriers, handling returns and reconciling settlements from payment providers. Most e-commerce businesses run this middle layer on spreadsheets and group chats — which is why growth breaks them. The storefront is the shop window. We build the engine room.",
  problems: [
    {
      pain: "Orders come from the website, Instagram and WhatsApp — into chaos.",
      answer: "Unified order management across every sales channel",
    },
    {
      pain: "We oversell items the website says are in stock.",
      answer: "Central inventory syncing availability across channels",
    },
    {
      pain: "Payment provider settlements never quite match our records.",
      answer: "Payment reconciliation against orders",
    },
    {
      pain: "Shipping status means logging into three courier portals.",
      answer: "Shipping management with per-order tracking",
    },
    {
      pain: "Returns are handled ad hoc and stock never comes back right.",
      answer: "Returns workflow adjusting stock and refunds properly",
    },
    {
      pain: "I can't see profit after gateway fees, shipping and returns.",
      answer: "Profitability dashboard with true per-order margins",
    },
  ],
  systems: [
    {
      name: "Order Management",
      description:
        "Orders from all channels in one queue, from paid to delivered.",
    },
    {
      name: "Product & Catalogue Management",
      description:
        "Products, variants, prices and channel availability.",
    },
    {
      name: "Inventory Management",
      description:
        "Central stock with reservations, sync and low-stock alerts.",
    },
    {
      name: "Customer Management",
      description:
        "Customers, orders, lifetime value and follow-up.",
    },
    {
      name: "Payment Tracking",
      description:
        "Gateway payments, transfers and settlements reconciled.",
    },
    {
      name: "Shipping Management",
      description:
        "Courier assignment, tracking and delivery confirmation.",
    },
    {
      name: "Returns Management",
      description:
        "Return requests, approvals, stock re-entry and refunds.",
    },
    {
      name: "Staff Management",
      description:
        "Packing, dispatch and support roles with accountability.",
    },
    {
      name: "Supplier Management",
      description:
        "Suppliers, purchase orders and incoming stock.",
    },
    {
      name: "Invoicing",
      description:
        "Invoices and receipts, including B2B and bulk orders.",
    },
    {
      name: "Financial Management",
      description:
        "Revenue, costs, fees and margins across the operation.",
    },
    {
      name: "Marketing Data",
      description:
        "Orders attributed to channels and campaigns, fed to your ad tools.",
    },
    {
      name: "Dashboard",
      description:
        "Orders, fulfilment, stock and profit at a glance.",
    },
  ],
  featured: {
    name: "Order & Fulfilment Engine",
    intro:
      "Every order — from any channel — flows through one pipeline: confirmed, allocated, packed, shipped, delivered, reconciled.",
    features: [
      "Orders unified from website, Instagram, WhatsApp and marketplaces",
      "Payment confirmation before fulfilment starts",
      "Stock allocated and reserved automatically per order",
      "Pick-and-pack lists for fulfilment staff",
      "Courier assignment with tracking references",
      "Automatic customer notifications at each stage",
      "Failed and returned deliveries routed to a workflow",
      "Per-order margin after fees, shipping and returns",
    ],
  },
  workflow: {
    title: "One order through the engine",
    steps: [
      { label: "Order in", detail: "From any channel, into one queue" },
      { label: "Payment", detail: "Confirmed or flagged" },
      { label: "Allocation", detail: "Stock reserved" },
      { label: "Pack", detail: "Pick list, packed, checked" },
      { label: "Ship", detail: "Courier assigned, tracking issued" },
      { label: "Deliver", detail: "Confirmed; customer notified" },
      { label: "Reconcile", detail: "Settlement matched, margin recorded" },
    ],
  },
  dashboard: {
    title: "Store Operations Dashboard",
    stats: [
      { label: "Orders today", value: "214" },
      { label: "Awaiting fulfilment", value: "37", tone: "warn" },
      { label: "Revenue this week", value: "₦8.6M", tone: "accent" },
      { label: "Return rate", value: "2.4%" },
      { label: "Net margin", value: "19%", tone: "accent" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. orders + inventory)",
    focusedRange: "From ₦1M",
    completeLabel: "Complete e-commerce operations system",
    completeRange: "₦2M – ₦10M+",
    note: "We integrate with your existing storefront — this is the engine behind it, not a replacement website.",
    modules: [
      { name: "Order Management & Fulfilment", from: "From ₦1M" },
      { name: "Inventory & Stock Sync", from: "From ₦750K" },
      { name: "Payment Reconciliation", from: "From ₦750K" },
      { name: "Shipping & Returns", from: "From ₦750K" },
      { name: "Customer Management", from: "From ₦500K" },
      { name: "Profitability Dashboard", from: "From ₦750K" },
    ],
  },
  faqs: [
    {
      question: "We already have a website on Shopify/WooCommerce. Do we need this?",
      answer:
        "The storefront handles browsing and checkout. This system handles what happens after: unified orders, stock truth, fulfilment, couriers, returns and margins. We integrate with your storefront rather than replacing it.",
    },
    {
      question: "Can it keep stock in sync across the website and social selling?",
      answer:
        "Yes. Inventory is centralised, orders from every channel deduct from the same stock, and availability can sync back to the storefront.",
    },
    {
      question: "How does payment reconciliation work?",
      answer:
        "Gateway settlements and transfers are matched against orders, so short settlements, double refunds and unconfirmed payments stop hiding in the volume.",
    },
    {
      question: "Can it handle bulk/wholesale orders alongside retail?",
      answer:
        "Yes — B2B orders get their own pricing, invoicing and credit terms while flowing through the same fulfilment pipeline.",
    },
    {
      question: "What couriers can it work with?",
      answer:
        "Any courier you use: integrated via API where the courier supports it, or managed through structured manual tracking where they don't.",
    },
  ],
  seo: {
    title: "E-commerce Operations & Order Management Software in Nigeria",
    description:
      "Custom e-commerce back-office systems in Nigeria: unified order management, inventory sync, payment reconciliation, shipping, returns and per-order profitability.",
  },
};
