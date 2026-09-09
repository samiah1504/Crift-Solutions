import type { Industry } from "../types";

export const other: Industry = {
  slug: "other",
  name: "Every Other Business",
  shortName: "Other Businesses",
  cardHook:
    "Don't see your industry? That's normal. Show us how your business works.",
  hero: {
    headline: "Your business doesn't fit a category? Even better.",
    subheadline:
      "The more unusual your operation, the less off-the-shelf software fits it — and the more a custom system built around your actual workflow pays off.",
  },
  understanding:
    "Maybe you run a car wash with fleet contracts, a printing press, a farm, a church, an event business, a cooperative, a training academy or something nobody has a template for. You've tried generic software and it always fights the way you actually work. That's not a reason to keep suffering with spreadsheets — it's the exact situation custom systems exist for. You don't need to explain your business in software terms. Explain it in your terms, and we'll translate.",
  problems: [
    {
      pain: "Off-the-shelf software never fits how we actually operate.",
      answer: "A custom system designed around your real workflow",
    },
    {
      pain: "Our records live in spreadsheets, chats and notebooks.",
      answer: "One system holding your records, accessible and safe",
    },
    {
      pain: "Everything depends on one or two people's memory.",
      answer: "Processes captured in software, not in heads",
    },
    {
      pain: "I can't see what's happening unless I'm physically there.",
      answer: "Dashboards showing your operation from anywhere",
    },
    {
      pain: "Money comes in and goes out with more faith than records.",
      answer: "Payment, invoicing and expense tracking",
    },
    {
      pain: "I know something should be automated — I just can't name it.",
      answer: "A workflow study that tells you what to build (and what not to)",
    },
  ],
  systems: [
    {
      name: "Workflow Study & Recommendation",
      description:
        "We study how your business runs and recommend what should be built — and what shouldn't.",
    },
    {
      name: "Custom Operations System",
      description:
        "Your core process — whatever it is — turned into software that fits it exactly.",
    },
    {
      name: "Staff Management",
      description:
        "Attendance, tasks, roles and accountability, whatever the industry.",
    },
    {
      name: "Customer / Member / Client Records",
      description:
        "The people you serve, their history and their balances.",
    },
    {
      name: "Invoicing & Payments",
      description:
        "Quotations, invoices, receipts and who-owes-what.",
    },
    {
      name: "Inventory & Assets",
      description:
        "Whatever you stock, use or maintain — tracked.",
    },
    {
      name: "Financial Management",
      description:
        "Money in, money out, and what's actually left.",
    },
    {
      name: "Dashboards & Reports",
      description:
        "Your operation, visible on one screen.",
    },
    {
      name: "Portals",
      description:
        "Secure logins for the people you serve, where it helps.",
    },
    {
      name: "Automation & Notifications",
      description:
        "Reminders, alerts and hand-offs done by the system.",
    },
  ],
  featured: {
    name: "The Workflow Study",
    intro:
      "Before any software is proposed, we learn your operation properly. The output is a clear recommendation — not a sales pitch for everything we can build.",
    features: [
      "We interview you and the people who do the daily work",
      "We map how information and money actually move today",
      "We identify the bottlenecks, leaks and repetitive work",
      "We recommend what to build first — and what not to build at all",
      "You get a phased plan with indicative costs",
      "You can start with one focused tool, not a platform",
      "Everything is designed to connect as you add more later",
    ],
  },
  workflow: {
    title: "From 'something is wrong' to a working system",
    steps: [
      { label: "Talk", detail: "Tell us what's frustrating you — in your words" },
      { label: "Study", detail: "We learn how your business actually works" },
      { label: "Recommend", detail: "What to build, in what order, at what cost" },
      { label: "Build", detail: "Starting with the highest-impact piece" },
      { label: "Adopt", detail: "We train your team and support the change" },
      { label: "Grow", detail: "Add modules as the business grows" },
    ],
  },
  dashboard: {
    title: "Your Operation, On One Screen",
    stats: [
      { label: "The number you check daily", value: "Visible" },
      { label: "Who owes you", value: "Known", tone: "accent" },
      { label: "What needs attention", value: "Flagged", tone: "warn" },
      { label: "What staff completed", value: "Recorded" },
      { label: "What it all cost", value: "Counted" },
    ],
  },
  pricing: {
    focusedLabel: "Focused tools",
    focusedRange: "₦500K – ₦1.5M",
    completeLabel: "Complete business systems",
    completeRange: "₦1.5M – ₦15M+",
    note: "The workflow study tells you exactly where in the range your needs fall before you commit.",
    modules: [
      { name: "Staff Management", from: "From ₦500K" },
      { name: "Inventory / Asset Tracking", from: "From ₦500K" },
      { name: "Invoicing & Payments", from: "From ₦500K" },
      { name: "Customer / Member Records", from: "From ₦500K" },
      { name: "Business Dashboard", from: "From ₦500K" },
      { name: "Custom Operations System", from: "From ₦750K" },
    ],
  },
  faqs: [
    {
      question: "My industry isn't on your list. Can you really build for it?",
      answer:
        "Yes. Under every industry, the building blocks are the same: people, stock or assets, money, customers and processes. We learn your specific workflow and assemble the system around it.",
    },
    {
      question: "I don't know what software I need. Where do I start?",
      answer:
        "Start by telling us what frustrates you — what you do manually, what keeps going wrong, what you wish you could see. Discovering what should be built is our job, not yours.",
    },
    {
      question: "What if I only need something small?",
      answer:
        "Then that's what we'll recommend. Focused tools from ₦500K exist precisely because most businesses should start small. We'd rather build the right small thing than the wrong big one.",
    },
    {
      question: "How do I know you understand my type of business?",
      answer:
        "The workflow study comes first. Before anything is built, you'll see your own operation mapped back to you — and you'll know immediately whether we've understood it.",
    },
    {
      question: "Can the system grow if my business changes?",
      answer:
        "Yes — everything we build is modular by design. Start with one problem, add the next module when you're ready, and the pieces connect instead of multiplying apps.",
    },
  ],
  seo: {
    title: "Custom Business Systems for Any Industry in Nigeria",
    description:
      "Whatever your business does, Crift Solutions studies how it works and builds the management system around it — staff, inventory, invoicing, customers, dashboards and more.",
  },
};
