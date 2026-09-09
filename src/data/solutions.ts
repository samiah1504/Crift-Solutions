import type { Solution, SolutionCategory } from "./types";

export const solutionCategories: Record<
  SolutionCategory,
  { name: string; description: string }
> = {
  operations: {
    name: "Operations",
    description:
      "The systems that run the physical work of your business — stock, orders, production and projects.",
  },
  people: {
    name: "People",
    description:
      "Know who is working, what they have been assigned, and what needs your attention.",
  },
  money: {
    name: "Money",
    description:
      "Know who has paid, who still owes you, what you are spending and what you are actually making.",
  },
  customers: {
    name: "Customers",
    description:
      "Keep your customers, conversations, orders and history in one place — and give them their own window into your business.",
  },
  control: {
    name: "Control",
    description:
      "See what is happening across the business without asking anybody — and hold everyone accountable.",
  },
  automation: {
    name: "Connection",
    description:
      "Stop doing by hand what the system can do for you — automation, integrations, notifications and data moving between your tools without retyping.",
  },
};

export const solutions: Solution[] = [
  // OPERATIONS
  {
    slug: "inventory-management",
    name: "Inventory Management",
    category: "operations",
    promise:
      "Know what came in, what went out, what's available, what's reserved and where it is.",
    description:
      "Stock-in and stock-out recording, stock counts, transfers between locations, low-stock alerts, reserved stock and a full history of every movement — so stock stops disappearing quietly.",
    icon: "boxes",
  },
  {
    slug: "order-management",
    name: "Order Management",
    category: "operations",
    promise:
      "Every order in one place — what was ordered, what has been paid, what is ready and what has been delivered.",
    description:
      "Capture orders from any channel, track their status from confirmation to delivery, and stop scrolling through chats to find out what a customer asked for.",
    icon: "clipboard-list",
  },
  {
    slug: "procurement",
    name: "Procurement & Purchasing",
    category: "operations",
    promise:
      "Control what is bought, from whom, at what price, and whether it actually arrived.",
    description:
      "Purchase requests, approvals, purchase orders, supplier prices and goods-received records — so buying follows a process instead of a phone call.",
    icon: "shopping-cart",
  },
  {
    slug: "warehouse-management",
    name: "Warehouse Management",
    category: "operations",
    promise: "Know exactly what is in every location and who touched it last.",
    description:
      "Locations, bins, transfers, picking and dispatch records for businesses that store and move goods at volume.",
    icon: "warehouse",
  },
  {
    slug: "production-management",
    name: "Production Management",
    category: "operations",
    promise:
      "Know what went into production, what came out, and what each unit actually cost.",
    description:
      "Production batches, bills of materials, waste tracking and finished-goods records — so you price from real numbers, not guesses.",
    icon: "factory",
  },
  {
    slug: "project-management",
    name: "Project Management",
    category: "operations",
    promise:
      "See every project's status, cost and profitability without calling a meeting.",
    description:
      "Projects, stages, tasks, budgets, expenses and client billing in one view — built around how your projects actually run.",
    icon: "kanban-square",
  },
  {
    slug: "delivery-management",
    name: "Delivery Management",
    category: "operations",
    promise:
      "Know where every delivery is, who is handling it, and proof that it arrived.",
    description:
      "Dispatch assignment, delivery status, driver tracking and proof of delivery — for any business that moves goods to customers.",
    icon: "truck",
  },
  // PEOPLE
  {
    slug: "staff-management",
    name: "Staff Management",
    category: "people",
    promise:
      "Know who is working, what they've been assigned, what they've completed and what needs your attention.",
    description:
      "Staff records, roles, permissions, assignments and performance history — so responsibility is clear and nothing depends on memory.",
    icon: "users",
  },
  {
    slug: "attendance",
    name: "Attendance & Time",
    category: "people",
    promise: "Know who showed up, when, and who keeps not showing up.",
    description:
      "Clock-in records, lateness and absence tracking, leave management and reports you can act on.",
    icon: "clock",
  },
  {
    slug: "task-management",
    name: "Task Management",
    category: "people",
    promise:
      "Assign work once and see it done — without following up on WhatsApp.",
    description:
      "Tasks with owners, deadlines and status. Everyone knows what they are responsible for, and you can see what is stuck.",
    icon: "check-square",
  },
  {
    slug: "payroll",
    name: "Payroll",
    category: "people",
    promise:
      "Salaries, deductions and allowances calculated correctly, every month.",
    description:
      "Payroll runs connected to attendance and staff records — with payslips and a clear history.",
    icon: "banknote",
  },
  // MONEY
  {
    slug: "invoicing",
    name: "Invoicing & Receipts",
    category: "money",
    promise:
      "Create quotations, invoices and receipts while keeping track of who has paid and who still owes you.",
    description:
      "Professional quotations and invoices, payment recording, part-payments, balances and automatic receipts — no more calculating balances in your head.",
    icon: "receipt",
  },
  {
    slug: "expenses",
    name: "Expense Management",
    category: "money",
    promise: "Know where the money is going, by category, branch and month.",
    description:
      "Record and approve expenses, attach evidence, and see spending patterns before they become problems.",
    icon: "wallet",
  },
  {
    slug: "financial-management",
    name: "Financial Management",
    category: "money",
    promise:
      "Income, expenses, balances and profit — visible without waiting for month-end.",
    description:
      "Internal accounting built around your operations: money in, money out, who owes you, who you owe, and what's actually left.",
    icon: "landmark",
  },
  {
    slug: "profitability",
    name: "Profitability Tracking",
    category: "money",
    promise:
      "Know which products, projects or branches actually make you money.",
    description:
      "Costs matched against income per product, project, order or branch — so you stop subsidising the parts of your business that lose money.",
    icon: "trending-up",
  },
  // CUSTOMERS
  {
    slug: "customer-management",
    name: "Customer Management (CRM)",
    category: "customers",
    promise:
      "Keep your customers, conversations, orders and history in one place.",
    description:
      "Customer records, contact history, orders, payments and follow-ups — so any staff member can pick up where another left off.",
    icon: "contact",
  },
  {
    slug: "client-portal",
    name: "Client & Customer Portals",
    category: "customers",
    promise:
      "Give clients their own login to see progress, documents and payments — without calling you.",
    description:
      "A secure portal where your customers, clients, parents, patients or pilgrims see exactly what you choose to show them: status, balances, documents and updates.",
    icon: "layout-panel-left",
  },
  {
    slug: "supplier-management",
    name: "Supplier Management",
    category: "customers",
    promise:
      "Every supplier's prices, history and outstanding balances in one place.",
    description:
      "Supplier records, purchase history, price comparisons and balances — so you negotiate from facts.",
    icon: "handshake",
  },
  // CONTROL
  {
    slug: "business-dashboards",
    name: "Business Dashboards",
    category: "control",
    promise:
      "Open one screen and know how your business is doing today.",
    description:
      "Live dashboards showing the numbers you actually care about — sales, stock, cash, staff, outstanding balances — pulled from your own operations.",
    icon: "layout-dashboard",
  },
  {
    slug: "reporting",
    name: "Reporting & Analytics",
    category: "control",
    promise:
      "The reports you keep asking staff to prepare — generated automatically.",
    description:
      "Daily, weekly and monthly reports on sales, stock, payments, attendance and anything else your system records.",
    icon: "bar-chart-3",
  },
  {
    slug: "approval-workflows",
    name: "Approval Workflows",
    category: "control",
    promise:
      "Nothing significant happens in your business without the right person approving it.",
    description:
      "Structured approvals for expenses, purchases, discounts, leave and anything else that currently depends on a phone call to you.",
    icon: "shield-check",
  },
  {
    slug: "document-management",
    name: "Document Management",
    category: "control",
    promise:
      "Contracts, certificates and records stored where you can find them.",
    description:
      "Organised document storage attached to the customers, staff, projects and transactions they belong to.",
    icon: "folder-open",
  },
  // AUTOMATION
  {
    slug: "workflow-automation",
    name: "Workflow Automation",
    category: "automation",
    promise:
      "The follow-ups, reminders and hand-offs your team forgets — done automatically.",
    description:
      "Automatic reminders for payments and appointments, notifications when something needs attention, and hand-offs between steps of your process.",
    icon: "workflow",
  },
  {
    slug: "notifications",
    name: "Notifications & Messaging",
    category: "automation",
    promise:
      "Customers and staff informed automatically — by SMS, WhatsApp or email.",
    description:
      "Payment reminders, order updates, appointment reminders and internal alerts sent from your system, not from someone's personal phone.",
    icon: "bell",
  },
  {
    slug: "integrations",
    name: "Integrations",
    category: "automation",
    promise:
      "Your system connected to the tools you already use.",
    description:
      "Payment gateways, SMS and WhatsApp providers, accounting tools and other software — connected so data moves without retyping.",
    icon: "plug",
  },
  {
    slug: "custom-systems",
    name: "Custom Business Systems",
    category: "automation",
    promise:
      "A process unique to your business, turned into software that fits it exactly.",
    description:
      "If your operation doesn't fit any standard software, that is exactly what we build for. Show us how it works and we design the system around it.",
    icon: "puzzle",
  },
];

export function solutionsByCategory(category: SolutionCategory): Solution[] {
  return solutions.filter((s) => s.category === category);
}

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}

/** The subset shown on the homepage grid. */
export const homepageSolutionSlugs = [
  "staff-management",
  "inventory-management",
  "invoicing",
  "financial-management",
  "order-management",
  "customer-management",
  "project-management",
  "procurement",
  "warehouse-management",
  "task-management",
  "attendance",
  "business-dashboards",
  "client-portal",
  "supplier-management",
  "delivery-management",
  "approval-workflows",
  "document-management",
  "reporting",
  "workflow-automation",
  "custom-systems",
];
