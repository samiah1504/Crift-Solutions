import type { Industry } from "../types";

export const retail: Industry = {
  slug: "retail",
  name: "Retail Stores",
  shortName: "Retail",
  cardHook:
    "Stock, staff and money — finally under your control, even when you're not in the shop.",
  hero: {
    headline:
      "Know what your store has, what your staff are doing and where your money is going.",
    subheadline:
      "Inventory, sales, staff accountability and internal accounting — built around how your store actually runs, across one branch or many.",
  },
  understanding:
    "Stock 'finishes' faster than sales explain. The figures your staff report and the cash in the drawer don't always agree. You can't travel without calling the shop every few hours. Restocking is guesswork because nobody knows exactly what's on the shelf versus what the book says. Retail doesn't fail from lack of customers — it leaks from lack of control.",
  problems: [
    {
      pain: "My stock keeps disappearing and nobody can explain it.",
      answer: "Inventory + staff accountability with a history of every movement",
    },
    {
      pain: "I can't confirm what was actually sold versus what was reported.",
      answer: "Sales recording tied to stock deductions and staff accounts",
    },
    {
      pain: "I only find out an item is finished when a customer asks for it.",
      answer: "Low-stock alerts and reorder-level tracking",
    },
    {
      pain: "Each branch is a separate mystery I manage by phone calls.",
      answer: "Branch management with per-branch stock, sales and transfers",
    },
    {
      pain: "I don't really know my profit — just what's left in the account.",
      answer: "Internal accounting with expenses, margins and daily summaries",
    },
    {
      pain: "Staff issues — lateness, absences, disputes — live in my head.",
      answer: "Staff management with attendance, roles and records",
    },
  ],
  systems: [
    {
      name: "Inventory Management",
      description:
        "Stock-in, stock-out, counts, transfers, barcode tracking and alerts.",
    },
    {
      name: "Sales Recording",
      description:
        "Every sale recorded, stock deducted, cash accounted for.",
    },
    {
      name: "Staff Management",
      description:
        "Attendance, tasks, sales responsibility, leave and permissions.",
    },
    {
      name: "Internal Accounting",
      description:
        "Money in, money out, expenses and daily balances per branch.",
    },
    {
      name: "Invoicing & Receipts",
      description:
        "Quotations, invoices and receipts for customers who buy on account.",
    },
    {
      name: "Purchasing & Suppliers",
      description:
        "Purchase orders, supplier prices, balances and goods received.",
    },
    {
      name: "Branch Management",
      description:
        "Per-branch stock, sales, staff and expenses — one owner view.",
    },
    {
      name: "Stock Transfer",
      description:
        "Move stock between branches with a record of who sent and received.",
    },
    {
      name: "Barcode Tracking",
      description:
        "Scan items in and out for speed and accuracy at the counter.",
    },
    {
      name: "Expense Management",
      description:
        "Every expense recorded, categorised and approved.",
    },
    {
      name: "Customer Management",
      description:
        "Customers, credit sales, balances and purchase history.",
    },
    {
      name: "Management Dashboard",
      description:
        "Sales, stock value, low stock, staff and expenses at a glance.",
    },
  ],
  featured: {
    name: "Inventory + Staff Accountability",
    intro:
      "The combination that stops stock from 'disappearing'. Every unit is tracked, and every movement has a name attached to it.",
    features: [
      "Stock-in recorded against supplier and purchase order",
      "Stock-out only through recorded sales or authorised transfers",
      "Every movement logged with the staff member responsible",
      "Physical stock counts reconciled against system records",
      "Reserved stock for paid-but-not-collected items",
      "Low-stock alerts before shelves go empty",
      "Barcode support for fast, accurate counter operations",
      "Variance reports that show exactly where the gaps are",
    ],
  },
  workflow: {
    title: "A trading day, fully accounted for",
    steps: [
      { label: "Open", detail: "Staff clock in; opening stock and cash confirmed" },
      { label: "Sell", detail: "Sales recorded; stock deducts automatically" },
      { label: "Restock", detail: "Goods received against purchase orders" },
      { label: "Transfer", detail: "Branch transfers logged both ends" },
      { label: "Expenses", detail: "Recorded and approved, not scribbled" },
      { label: "Close", detail: "Cash reconciled against recorded sales" },
      { label: "Report", detail: "You see the whole day from your phone" },
    ],
  },
  dashboard: {
    title: "Retail Dashboard",
    stats: [
      { label: "Sales today", value: "₦1.86M", tone: "accent" },
      { label: "Stock value", value: "₦23.4M" },
      { label: "Low-stock items", value: "14", tone: "warn" },
      { label: "Staff present", value: "11 / 12" },
      { label: "Expenses this week", value: "₦412K" },
    ],
  },
  pricing: {
    focusedLabel: "Individual modules (e.g. inventory alone)",
    focusedRange: "From ₦500K",
    completeLabel: "Complete retail system",
    completeRange: "₦3M – ₦10M+",
    note: "Multi-branch operations and barcode hardware affect scope — we'll advise before you commit.",
    modules: [
      { name: "Inventory Management", from: "From ₦500K" },
      { name: "Staff Management & Attendance", from: "From ₦500K" },
      { name: "Sales & Invoicing", from: "From ₦500K" },
      { name: "Purchasing & Suppliers", from: "From ₦750K" },
      { name: "Internal Accounting", from: "From ₦750K" },
      { name: "Branch Management", from: "From ₦1M" },
    ],
  },
  faqs: [
    {
      question: "Can it work across multiple branches?",
      answer:
        "Yes. Each branch runs its own stock, sales and staff, while you see everything combined. Stock transfers between branches are recorded on both ends.",
    },
    {
      question: "Do I need barcode scanners?",
      answer:
        "No — the system works with manual item selection. Barcode scanning is an optional addition that speeds up the counter and reduces errors, and we'll advise on affordable hardware if you want it.",
    },
    {
      question: "Will my staff resist using it?",
      answer:
        "The system is designed to be faster than the notebook it replaces, and implementation includes training. Honest staff usually embrace it — it protects them from blame as much as it protects you from loss.",
    },
    {
      question: "Can I see the shop from my phone while travelling?",
      answer:
        "Yes. The dashboard works on your phone: sales, stock, expenses and staff attendance, live, wherever you are.",
    },
    {
      question: "We already use a POS. Why do we need this?",
      answer:
        "A POS records sales. It usually doesn't manage staff accountability, supplier balances, branch transfers, expenses or give you a true profit picture. We build the system around your whole operation — and can integrate with your existing POS where practical.",
    },
  ],
  seo: {
    title: "Retail Inventory & Store Management Software in Nigeria",
    description:
      "Custom retail management systems for Nigerian stores: inventory control, staff accountability, sales, branch management and internal accounting — know your stock, staff and money.",
  },
};
