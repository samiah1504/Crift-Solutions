import type { Industry } from "../types";

export const professionalServices: Industry = {
  slug: "professional-services",
  name: "Professional Services",
  shortName: "Professional Services",
  cardHook:
    "Clients, projects, time, invoices and profitability — for firms that sell expertise.",
  hero: {
    headline:
      "Your firm sells time and expertise. Do you know where either is going?",
    subheadline:
      "For consulting firms, agencies, law firms, accounting practices and training businesses: clients, engagements, tasks, timesheets, invoicing and profitability in one system.",
  },
  understanding:
    "Work arrives by email, gets discussed in meetings, and lives in people's heads and personal folders. Billing happens late because nobody is sure what was done for whom. Some clients quietly consume triple the time they pay for — and your best people carry loads nobody can see. A firm's inventory is its hours and its knowledge. Most firms track neither.",
  problems: [
    {
      pain: "Billing is late because reconstructing what we did takes days.",
      answer: "Timesheets and activity records tied to clients and matters",
    },
    {
      pain: "Some clients consume far more time than they pay for.",
      answer: "Client profitability from time and expenses vs fees",
    },
    {
      pain: "Work status lives in people's heads and inboxes.",
      answer: "Project and task management per engagement",
    },
    {
      pain: "Proposals and quotes go out slowly and inconsistently.",
      answer: "Proposal and quotation system with templates",
    },
    {
      pain: "Client documents are scattered across drives and email.",
      answer: "Document management organised per client and engagement",
    },
    {
      pain: "Clients keep asking for status updates by phone.",
      answer: "Client portal with progress, documents and invoices",
    },
  ],
  systems: [
    {
      name: "Client Management",
      description:
        "Clients, contacts, engagements and full relationship history.",
    },
    {
      name: "Project / Engagement Management",
      description:
        "Matters, projects or campaigns with stages and deadlines.",
    },
    {
      name: "Task Management",
      description:
        "Work assigned with owners, priorities and due dates.",
    },
    {
      name: "Timesheets",
      description:
        "Time recorded per client and engagement, billable or not.",
    },
    {
      name: "Staff Management",
      description:
        "Team members, roles, workloads and utilisation.",
    },
    {
      name: "Document Management",
      description:
        "Files and correspondence per client and engagement.",
    },
    {
      name: "Proposals & Quotations",
      description:
        "Consistent, fast proposals with approval tracking.",
    },
    {
      name: "Invoicing",
      description:
        "Fee, retainer and time-based billing with receipts and balances.",
    },
    {
      name: "Expense Tracking",
      description:
        "Engagement expenses recorded and billed on where agreed.",
    },
    {
      name: "Payments & Receivables",
      description:
        "Who has paid, who owes, and automatic follow-up reminders.",
    },
    {
      name: "Profitability",
      description:
        "Margin per client, engagement and service line.",
    },
    {
      name: "Client Portal",
      description:
        "Clients see status, documents and invoices — securely.",
    },
    {
      name: "Dashboard",
      description:
        "Pipeline, workload, billing and receivables at a glance.",
    },
  ],
  featured: {
    name: "Engagement & Billing System",
    intro:
      "From signed proposal to paid invoice — every engagement tracked, every hour accounted for, every invoice on time.",
    features: [
      "Engagements set up from accepted proposals",
      "Tasks and deadlines visible across the team",
      "Time recorded against clients in seconds",
      "Fees, retainers and milestones billed on schedule",
      "Expenses captured per engagement",
      "Automatic invoice reminders for outstanding balances",
      "Engagement profitability: fees vs time and cost",
      "Utilisation view: who is overloaded, who is free",
    ],
  },
  workflow: {
    title: "An engagement, end to end",
    steps: [
      { label: "Enquiry", detail: "Captured with source and owner" },
      { label: "Proposal", detail: "Sent from templates, tracked to acceptance" },
      { label: "Engagement", detail: "Team, tasks and deadlines set" },
      { label: "Delivery", detail: "Work and time recorded as it happens" },
      { label: "Billing", detail: "Invoices generated on schedule" },
      { label: "Payment", detail: "Tracked, with automatic reminders" },
      { label: "Review", detail: "Profitability known while it still matters" },
    ],
  },
  portal: {
    name: "Client Portal",
    audience: "clients",
    features: [
      "Engagement status and milestones",
      "Shared documents and deliverables",
      "Invoices and payment history",
      "A secure channel for requests and updates",
    ],
  },
  dashboard: {
    title: "Firm Dashboard",
    stats: [
      { label: "Active engagements", value: "23" },
      { label: "Billed this month", value: "₦14.8M", tone: "accent" },
      { label: "Receivables", value: "₦6.2M", tone: "warn" },
      { label: "Team utilisation", value: "78%" },
      { label: "Proposals pending", value: "5" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. clients + billing)",
    focusedRange: "From ₦750K",
    completeLabel: "Complete practice system",
    completeRange: "₦2M – ₦8M+",
    note: "Client, engagement and billing modules first; timesheets and portals as the firm adopts the habit.",
    modules: [
      { name: "Client & Engagement Management", from: "From ₦750K" },
      { name: "Invoicing & Receivables", from: "From ₦500K" },
      { name: "Tasks & Timesheets", from: "From ₦500K" },
      { name: "Proposals & Quotations", from: "From ₦500K" },
      { name: "Client Portal", from: "From ₦1M" },
      { name: "Profitability Reporting", from: "From ₦750K" },
    ],
  },
  faqs: [
    {
      question: "Will senior staff actually fill timesheets?",
      answer:
        "Time entry is designed to take seconds, not minutes — and firms often start with engagement-level tracking rather than six-minute increments. Even coarse time data transforms billing and profitability.",
    },
    {
      question: "How is client confidentiality protected?",
      answer:
        "Access is role- and engagement-based: staff see only the clients and matters they work on, and every access is logged. This matters especially for law and accounting practices.",
    },
    {
      question: "We bill retainers, fixed fees and hourly — sometimes to the same client.",
      answer:
        "All three models are supported simultaneously. Each engagement carries its own billing arrangement, and invoicing follows it automatically.",
    },
    {
      question: "Can it replace our scattered spreadsheets and drives?",
      answer:
        "That is exactly the goal: clients, work, documents, time and money in one system instead of a spreadsheet per partner.",
    },
    {
      question: "Does it fit training businesses with cohorts and programmes?",
      answer:
        "Yes — programmes, cohorts, enrolments and fees map naturally onto the engagement model, with participant tracking added where needed.",
    },
  ],
  seo: {
    title: "Practice Management Software for Firms in Nigeria",
    description:
      "Custom systems for Nigerian consulting firms, agencies, law and accounting practices: client management, engagements, timesheets, invoicing, receivables and profitability.",
  },
};
