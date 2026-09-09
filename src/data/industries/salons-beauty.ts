import type { Industry } from "../types";

export const salonsBeauty: Industry = {
  slug: "salons-beauty",
  name: "Salons & Beauty Businesses",
  shortName: "Salons & Beauty",
  cardHook:
    "Clients, appointments, staff commissions and product sales — organised and growing.",
  hero: {
    headline:
      "Your clients should be in your system — not scattered across WhatsApp.",
    subheadline:
      "Appointments, client history, staff commissions, product stock and payments — one system for the whole salon, spa or studio.",
  },
  understanding:
    "Your best clients are loyal to a stylist, not a system — and when that stylist leaves, the client book leaves too. Appointments double-book, no-shows cost quiet money, product retail stock shrinks, and commissions get argued at month end because the records are in three notebooks. A beauty business grows on relationships. The system is what makes those relationships belong to the business.",
  problems: [
    {
      pain: "When a stylist leaves, their clients leave with them.",
      answer: "Client CRM owned by the business, not by staff phones",
    },
    {
      pain: "Double bookings and no-shows waste chairs and time.",
      answer: "Appointment scheduling with reminders",
    },
    {
      pain: "Commission calculations cause arguments every month.",
      answer: "Commission tracking computed from recorded services",
    },
    {
      pain: "Retail products sell — or vanish — with no records.",
      answer: "Product inventory with sales and stock tracking",
    },
    {
      pain: "I don't know who my best clients are or who's gone quiet.",
      answer: "Service history and follow-up reminders",
    },
    {
      pain: "Daily cash never quite matches services rendered.",
      answer: "Payments reconciled against recorded services",
    },
  ],
  systems: [
    {
      name: "Customer CRM",
      description:
        "Client profiles, preferences, history and total spend.",
    },
    {
      name: "Appointments",
      description:
        "Bookings per staff and chair, with automatic reminders.",
    },
    {
      name: "Service History",
      description:
        "Every visit recorded: services, products used, staff, notes.",
    },
    {
      name: "Staff & Attendance",
      description:
        "Stylists and therapists, schedules, attendance and roles.",
    },
    {
      name: "Commission Management",
      description:
        "Commission per service and product sale, computed automatically.",
    },
    {
      name: "Payments & Invoicing",
      description:
        "Payments recorded per visit, receipts issued, day reconciled.",
    },
    {
      name: "Product Inventory",
      description:
        "Retail and professional stock: usage, sales and alerts.",
    },
    {
      name: "Product Sales",
      description:
        "Retail sales tied to stock and commissions.",
    },
    {
      name: "Memberships & Packages",
      description:
        "Prepaid packages and memberships with usage tracking.",
    },
    {
      name: "Customer Follow-up",
      description:
        "Rebooking reminders and win-back messages for quiet clients.",
    },
    {
      name: "Expense Management",
      description:
        "Salon expenses recorded and categorised.",
    },
    {
      name: "Dashboard",
      description:
        "Bookings, revenue, top staff and top services at a glance.",
    },
  ],
  featured: {
    name: "Client & Appointment System",
    intro:
      "The client book, owned by the business — with a calendar that fills itself and clients who come back.",
    features: [
      "Client profiles with contact, preferences and allergies/notes",
      "Full service history per client, whoever attended to them",
      "Appointment calendar per staff member and station",
      "Automatic booking confirmations and reminders",
      "No-show and cancellation tracking",
      "Rebooking prompts after each visit",
      "Win-back reminders for clients gone quiet",
      "Birthday and loyalty touches, sent automatically",
    ],
  },
  workflow: {
    title: "A client visit, captured end to end",
    steps: [
      { label: "Booking", detail: "Appointment set; reminder scheduled" },
      { label: "Check-in", detail: "Client history in front of the stylist" },
      { label: "Service", detail: "Services and products used recorded" },
      { label: "Payment", detail: "Collected, receipted, reconciled" },
      { label: "Commission", detail: "Computed automatically for staff" },
      { label: "Rebooking", detail: "Next visit prompted before they leave" },
      { label: "Follow-up", detail: "Automatic if they go quiet" },
    ],
  },
  dashboard: {
    title: "Salon Dashboard",
    stats: [
      { label: "Appointments today", value: "26" },
      { label: "Revenue this week", value: "₦742K", tone: "accent" },
      { label: "No-shows this week", value: "3", tone: "warn" },
      { label: "Top staff", value: "Amara — ₦218K" },
      { label: "Low-stock products", value: "6", tone: "warn" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. clients + appointments)",
    focusedRange: "From ₦500K",
    completeLabel: "Complete salon system",
    completeRange: "₦1.5M – ₦6M+",
    note: "Clients and appointments first; commissions, inventory and memberships when you're ready.",
    modules: [
      { name: "Client CRM & Service History", from: "From ₦500K" },
      { name: "Appointments & Reminders", from: "From ₦500K" },
      { name: "Staff & Commission Management", from: "From ₦500K" },
      { name: "Payments & Invoicing", from: "From ₦500K" },
      { name: "Product Inventory & Sales", from: "From ₦500K" },
      { name: "Memberships & Packages", from: "From ₦500K" },
    ],
  },
  faqs: [
    {
      question: "Can clients book online?",
      answer:
        "Online booking can be enabled so clients pick services and times themselves, with your calendar staying in control of availability. Many salons start with internal booking first.",
    },
    {
      question: "How does commission tracking prevent disputes?",
      answer:
        "Every service and product sale is recorded against the staff member at the time it happens. Month-end commission is a report, not a negotiation.",
    },
    {
      question: "We sell products too. Is that a separate system?",
      answer:
        "No — retail stock, sales, and even products used during services run through the same system, connected to commissions and the day's takings.",
    },
    {
      question: "Does it work for spas, barbershops and nail studios?",
      answer:
        "Yes. Services, stations and staff roles are configured to your business — the model fits any appointment-and-service operation.",
    },
    {
      question: "What happens to our client records if we grow to two locations?",
      answer:
        "The client base stays central — a client of one branch is a client of the business — while bookings, staff and takings run per location.",
    },
  ],
  seo: {
    title: "Salon & Spa Management Software in Nigeria",
    description:
      "Custom salon management systems in Nigeria: client records, appointments, staff commissions, product inventory, memberships and follow-up — the client book your business owns.",
  },
};
