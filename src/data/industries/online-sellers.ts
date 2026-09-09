import type { Industry } from "../types";

export const onlineSellers: Industry = {
  slug: "online-sellers",
  name: "Online Sellers",
  shortName: "Online Sellers",
  cardHook:
    "Orders, payments, customers and deliveries — out of your chats and into one system.",
  hero: {
    headline: "You don't need a big office to need a proper business system.",
    subheadline:
      "For Instagram, WhatsApp and TikTok sellers: orders, payments, inventory, customers and deliveries managed in one place instead of a thousand chats.",
  },
  understanding:
    "Your business lives inside WhatsApp. Orders arrive as voice notes, payment confirmations as screenshots, and delivery addresses are somewhere in the scroll. You know you've forgotten orders before — you just don't know how many. When you finally sit down to count profit, you're reconstructing the month from chats, alerts and memory. The business is real. The system behind it should be too.",
  problems: [
    {
      pain: "Orders get lost in my chats and I only find out when the customer complains.",
      answer: "Order Management that captures every order with a status",
    },
    {
      pain: "I can't remember who has paid and who is 'sending it now'.",
      answer: "Payment tracking tied to each order",
    },
    {
      pain: "I promise items I don't actually have in stock.",
      answer: "Inventory with live availability and reserved stock",
    },
    {
      pain: "Dispatch riders collect items and updates stop there.",
      answer: "Delivery tracking from dispatch to confirmed delivery",
    },
    {
      pain: "I have loyal customers but no record of who they are or what they buy.",
      answer: "Customer database with order history and follow-ups",
    },
    {
      pain: "I honestly don't know my real profit after ads, delivery and costs.",
      answer: "Profit dashboard with sales, costs and margins",
    },
  ],
  systems: [
    {
      name: "Order Management",
      description:
        "Every order captured with items, amount, payment and delivery status.",
    },
    {
      name: "Inventory",
      description:
        "What's in stock, what's reserved, what's finished — before you promise it.",
    },
    {
      name: "Customer Database",
      description:
        "Names, numbers, addresses, order history and total spend.",
    },
    {
      name: "Payment Tracking",
      description:
        "Confirmed payments, pending transfers and balances per order.",
    },
    {
      name: "Invoicing & Receipts",
      description:
        "Professional invoices and receipts instead of screenshots.",
    },
    {
      name: "Delivery Tracking",
      description:
        "Dispatch assignments, delivery status and confirmations.",
    },
    {
      name: "Staff Management",
      description:
        "Give staff access to orders and stock without giving them your phone.",
    },
    {
      name: "Profit Dashboard",
      description:
        "Sales, product costs, delivery costs and what's actually left.",
    },
    {
      name: "Product Catalogue",
      description:
        "Products, prices, photos and variants in one organised list.",
    },
    {
      name: "Customer Follow-up",
      description:
        "Reminders to re-contact buyers — restocks, repeat orders, abandoned interest.",
    },
    {
      name: "Returns Management",
      description:
        "Returns and exchanges recorded, with stock and refunds adjusted.",
    },
  ],
  featured: {
    name: "Order Management System",
    intro:
      "Built for how you actually sell: the order still arrives in the chat — but it lives, moves and completes inside your system.",
    features: [
      "Orders logged in seconds with customer, items and amount",
      "Payment status: paid, part-paid, pending — visible at a glance",
      "Stock automatically reserved when an order is confirmed",
      "Delivery details captured once, not scrolled for later",
      "Order status from confirmation to delivered",
      "Daily list of unfulfilled and unpaid orders",
      "Order history per customer",
      "Works on your phone — no office required",
    ],
  },
  workflow: {
    title: "One order, start to finish",
    steps: [
      { label: "Customer order", detail: "Captured from DM, WhatsApp or call" },
      { label: "Payment", detail: "Confirmed and recorded against the order" },
      { label: "Confirmation", detail: "Stock reserved, customer notified" },
      { label: "Fulfilment", detail: "Packed and ready, status updated" },
      { label: "Dispatch", detail: "Rider assigned with delivery details" },
      { label: "Delivery", detail: "Confirmed delivered" },
      { label: "Completed", detail: "Profit recorded; customer saved for next time" },
    ],
  },
  dashboard: {
    title: "Seller Dashboard",
    stats: [
      { label: "Orders this week", value: "87" },
      { label: "Revenue this week", value: "₦1.24M", tone: "accent" },
      { label: "Awaiting payment", value: "9", tone: "warn" },
      { label: "Out for delivery", value: "12" },
      { label: "Profit this month", value: "₦2.1M", tone: "accent" },
    ],
  },
  pricing: {
    focusedLabel: "Focused tools (e.g. orders + payments)",
    focusedRange: "From ₦750K",
    completeLabel: "Complete seller system",
    completeRange: "₦750K – ₦3M+",
    note: "Most sellers start with orders, payments and inventory, then add delivery tracking and customer follow-up.",
    modules: [
      { name: "Order Management", from: "From ₦500K" },
      { name: "Inventory & Product Catalogue", from: "From ₦500K" },
      { name: "Payment Tracking & Invoicing", from: "From ₦500K" },
      { name: "Customer Database & Follow-up", from: "From ₦500K" },
      { name: "Delivery Tracking", from: "From ₦500K" },
      { name: "Profit Dashboard", from: "From ₦500K" },
    ],
  },
  faqs: [
    {
      question: "I run everything from my phone. Will this work for me?",
      answer:
        "Yes — the system is designed mobile-first. Logging an order takes seconds on your phone, and your dashboard is wherever you are.",
    },
    {
      question: "Do my customers have to change how they order?",
      answer:
        "No. They keep ordering through DMs and WhatsApp exactly as they do now. What changes is what happens on your side: the order enters a system instead of staying in the chat.",
    },
    {
      question: "Is this not too much for a small business?",
      answer:
        "The system is sized to your operation — a focused order-and-payment tracker, not an enterprise platform. It grows only when your business does.",
    },
    {
      question: "Can it connect to my payment provider?",
      answer:
        "Payment gateway integration can be added so transfers are confirmed automatically. We'll advise whether it's worth it at your volume.",
    },
    {
      question: "What if I later open a physical store?",
      answer:
        "The same system extends into retail: branch stock, staff accounts and a counter workflow can be added without starting over.",
    },
  ],
  seo: {
    title: "Order & Inventory Management for Online Sellers in Nigeria",
    description:
      "Custom systems for Instagram, WhatsApp and TikTok sellers in Nigeria: order management, payment tracking, inventory, customer records, delivery tracking and profit dashboards.",
  },
};
