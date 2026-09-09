import type { Industry } from "../types";

export const restaurants: Industry = {
  slug: "restaurants",
  name: "Restaurants",
  shortName: "Restaurants",
  cardHook:
    "Ingredients, recipes, waste and sales — know what each meal really costs you.",
  hero: {
    headline:
      "Know what you're selling, what you're wasting and what each meal is really costing you.",
    subheadline:
      "Ingredient stock, recipe costing, purchasing, staff and sales — connected so the kitchen and the books finally agree.",
  },
  understanding:
    "The restaurant is busy, the account balance says otherwise. Ingredients are bought daily at moving prices, portions vary by who's cooking, waste goes unrecorded, and menu prices were set months ago. Staff meals, spoilage and 'finished' stock quietly eat the margin. A busy restaurant with unknown food costs isn't a business yet — it's a very hard job. The fix starts with knowing your numbers per plate.",
  problems: [
    {
      pain: "We're always busy but the profit never shows.",
      answer: "Recipe costing showing true cost and margin per menu item",
    },
    {
      pain: "Ingredients finish mid-service without warning.",
      answer: "Ingredient inventory with par levels and alerts",
    },
    {
      pain: "I can't tell how much we waste or where it goes.",
      answer: "Waste tracking by item, reason and cost",
    },
    {
      pain: "Purchases happen daily in cash with patchy records.",
      answer: "Purchasing and supplier management with price history",
    },
    {
      pain: "Sales figures depend on who was at the counter.",
      answer: "Sales recording reconciled against stock used",
    },
    {
      pain: "Multiple branches, and each one is a separate mystery.",
      answer: "Branch management with per-branch stock, sales and costs",
    },
  ],
  systems: [
    {
      name: "Ingredient Inventory",
      description:
        "Ingredient stock in, stock used, balances and alerts.",
    },
    {
      name: "Recipe / BOM Costing",
      description:
        "Each menu item's ingredients, portions and true cost per plate.",
    },
    {
      name: "Purchasing",
      description:
        "Daily market and supplier purchases recorded at real prices.",
    },
    {
      name: "Supplier Management",
      description:
        "Suppliers, price history and outstanding balances.",
    },
    {
      name: "Sales Recording",
      description:
        "Sales per item, per day, per branch — reconciled with stock.",
    },
    {
      name: "Waste Tracking",
      description:
        "Spoilage, returns and errors recorded with cost impact.",
    },
    {
      name: "Staff & Attendance",
      description:
        "Kitchen and floor staff, shifts, attendance and roles.",
    },
    {
      name: "Expense Management",
      description:
        "Gas, power, maintenance and every other cost, categorised.",
    },
    {
      name: "Invoicing",
      description:
        "Invoices and receipts for catering, events and corporate clients.",
    },
    {
      name: "Financial Management",
      description:
        "Daily income vs spend, and what's actually left.",
    },
    {
      name: "Branch Management",
      description:
        "Each outlet's stock, sales and costs — one owner view.",
    },
    {
      name: "Management Dashboard",
      description:
        "Sales, food cost %, waste and staff at a glance.",
    },
  ],
  featured: {
    name: "Recipe Costing & Food Cost Control",
    intro:
      "The number every restaurant lives or dies by — food cost per plate — calculated from your real recipes and real purchase prices.",
    features: [
      "Recipes defined per menu item with exact ingredient quantities",
      "Ingredient costs updated automatically from purchases",
      "True cost per plate vs menu price vs margin",
      "Food cost percentage tracked daily and weekly",
      "Alerts when an item's margin drops below target",
      "Theoretical usage vs actual stock used — variance exposed",
      "Waste costed by item and reason",
      "Menu pricing decisions backed by numbers",
    ],
  },
  workflow: {
    title: "A day, from market to close",
    steps: [
      { label: "Purchase", detail: "Market buys recorded at real prices" },
      { label: "Stock-in", detail: "Ingredients received into inventory" },
      { label: "Prep & service", detail: "Recipes drive expected usage" },
      { label: "Sales", detail: "Every sale recorded per item" },
      { label: "Waste", detail: "Spoilage and errors logged" },
      { label: "Close", detail: "Sales vs stock used vs cash reconciled" },
      { label: "Report", detail: "Food cost % and profit for the day" },
    ],
  },
  dashboard: {
    title: "Restaurant Dashboard",
    stats: [
      { label: "Sales today", value: "₦486K", tone: "accent" },
      { label: "Food cost", value: "34%", tone: "warn" },
      { label: "Best seller", value: "Jollof + chicken" },
      { label: "Waste this week", value: "₦31K", tone: "warn" },
      { label: "Staff on shift", value: "14" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. inventory + costing)",
    focusedRange: "From ₦750K",
    completeLabel: "Complete restaurant system",
    completeRange: "₦2M – ₦8M+",
    note: "Ingredient inventory with recipe costing is where the hidden money usually is.",
    modules: [
      { name: "Ingredient Inventory", from: "From ₦750K" },
      { name: "Recipe / BOM Costing", from: "From ₦750K" },
      { name: "Purchasing & Suppliers", from: "From ₦500K" },
      { name: "Staff & Attendance", from: "From ₦500K" },
      { name: "Sales & Expenses", from: "From ₦500K" },
      { name: "Branch Management", from: "From ₦1M" },
    ],
  },
  faqs: [
    {
      question: "We already have a POS. Isn't that enough?",
      answer:
        "A POS records what you sold. It doesn't know what the plate cost you, what was wasted, or why stock and sales don't reconcile. We build the control system behind the counter — and can integrate with your POS where practical.",
    },
    {
      question: "Kitchen staff won't weigh every ingredient. Does costing still work?",
      answer:
        "Yes. Recipes set the standard once, purchases set real prices, and the system compares theoretical usage with actual stock movement — variance shows up without turning your kitchen into a lab.",
    },
    {
      question: "Can it handle catering and event orders too?",
      answer:
        "Yes — event quotes, invoices, deposits and balances run through the same system, costed from the same recipes.",
    },
    {
      question: "Does it work for multiple branches?",
      answer:
        "Yes. Each branch runs its own stock, sales and costs, and you compare branches side by side — including food cost percentage per branch.",
    },
    {
      question: "How fast can we start?",
      answer:
        "A focused inventory-and-costing system can be live in weeks. We start with your top-selling menu items, prove the numbers, then extend to the full menu.",
    },
  ],
  seo: {
    title: "Restaurant Management & Food Costing Software in Nigeria",
    description:
      "Custom restaurant systems in Nigeria: ingredient inventory, recipe costing, waste tracking, purchasing, staff management and branch dashboards — know what each meal costs.",
  },
};
