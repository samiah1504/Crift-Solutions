import type { Industry } from "../types";

export const schools: Industry = {
  slug: "schools",
  name: "Schools",
  shortName: "Schools",
  cardHook:
    "Fees, attendance, results, staff and parents — connected in one system.",
  hero: {
    headline: "Your school has outgrown spreadsheets.",
    subheadline:
      "Manage fees, students, staff, attendance, results and parents with systems built around how your school actually operates.",
  },
  understanding:
    "Every term it's the same cycle: chasing parents for fees, reconciling payments against handwritten receipts, compiling results from teachers' notebooks, and answering the same questions from parents over and over. Your bursar has one spreadsheet, the head teacher has another, and nobody can say — right now — exactly how much is outstanding across the school. That is not a discipline problem. It is a systems problem.",
  problems: [
    {
      pain: "I spend every term chasing parents for school fees.",
      answer: "School Fee Management with balances, reminders and receipts",
    },
    {
      pain: "I can't tell exactly how much is outstanding across the school.",
      answer: "Live fee dashboard showing collected vs outstanding per class",
    },
    {
      pain: "Compiling results takes teachers weeks every term.",
      answer: "Result Management with teacher entry and automatic report cards",
    },
    {
      pain: "Parents call the school for information we could just show them.",
      answer: "Parent Portal with fees, results, attendance and announcements",
    },
    {
      pain: "Attendance registers live in paper books nobody ever looks at again.",
      answer: "Student Attendance with daily records and absence patterns",
    },
    {
      pain: "I don't know which staff are performing and who keeps missing school.",
      answer: "Staff Management with attendance, roles and records",
    },
  ],
  systems: [
    {
      name: "Complete School Management System",
      description:
        "Students, fees, staff, attendance, results and parents in one connected platform.",
    },
    {
      name: "School Fee Management",
      description:
        "Fee structures, balances, payment recording, receipts and reminders.",
    },
    {
      name: "Parent Portal",
      description:
        "Parents log in to see fees, results, attendance and announcements.",
    },
    {
      name: "Student Attendance",
      description:
        "Daily attendance per class with absence and lateness patterns.",
    },
    {
      name: "Result Management",
      description:
        "Score entry by teachers, automatic computation and report cards.",
    },
    {
      name: "Teacher & Staff Management",
      description:
        "Staff records, roles, attendance, subjects and class assignments.",
    },
    {
      name: "Student Registration",
      description:
        "Admissions, student records, class placement and documents.",
    },
    {
      name: "Invoicing & Receipts",
      description:
        "Term invoices per student and automatic receipts for every payment.",
    },
    {
      name: "Financial Management",
      description:
        "School income, expenses and balances — beyond just fees.",
    },
    {
      name: "Communication & Notifications",
      description:
        "Fee reminders, announcements and term updates by SMS, WhatsApp or email.",
    },
    {
      name: "Report Card System",
      description:
        "Professional, consistent report cards generated from entered scores.",
    },
    {
      name: "School Dashboard",
      description:
        "Enrollment, fees collected, outstanding balances and attendance at a glance.",
    },
  ],
  featured: {
    name: "School Fee Management System",
    intro:
      "The system most schools start with. Every student, every fee, every payment and every balance — visible to the people who need it.",
    features: [
      "Student database with class, guardian and contact details",
      "Fee structures per class, term and category (tuition, bus, uniform, extras)",
      "Individual student balances updated with every payment",
      "Payment recording with automatic, numbered receipts",
      "Outstanding balance lists per class — ready for follow-up",
      "Full payment history per student and per family",
      "Parent visibility of what has been paid and what is owed",
      "Automatic fee reminders by SMS or WhatsApp",
      "Collection reports per day, week, term and class",
    ],
  },
  workflow: {
    title: "A term, from resumption to report cards",
    steps: [
      { label: "Registration", detail: "Students enrolled or promoted into new classes" },
      { label: "Fee invoicing", detail: "Term fees generated per student automatically" },
      { label: "Payments", detail: "Recorded with receipts; balances update instantly" },
      { label: "Attendance", detail: "Taken daily per class in seconds" },
      { label: "Assessment", detail: "Teachers enter scores directly" },
      { label: "Results", detail: "Report cards computed and generated" },
      { label: "Parents", detail: "See fees, results and attendance in the portal" },
    ],
  },
  portal: {
    name: "Parent Portal",
    audience: "parents",
    features: [
      "Fees: what has been paid, what is outstanding, full history",
      "Attendance: their child's daily record",
      "Results: report cards each term",
      "Announcements and term calendar",
      "Documents: newsletters, letters, forms",
      "Direct communication with the school",
    ],
  },
  dashboard: {
    title: "School Dashboard",
    stats: [
      { label: "Students enrolled", value: "642" },
      { label: "Fees collected this term", value: "₦48.2M", tone: "accent" },
      { label: "Outstanding fees", value: "₦9.7M", tone: "warn" },
      { label: "Attendance today", value: "94%" },
      { label: "Results published", value: "18 / 21 classes" },
    ],
  },
  pricing: {
    focusedLabel: "Focused modules (e.g. fee management alone)",
    focusedRange: "From ₦500K",
    completeLabel: "Complete school management system",
    completeRange: "₦3M – ₦15M+",
    note: "Most schools start with fee management, then add results, attendance and the parent portal over time.",
    modules: [
      { name: "School Fee Management", from: "From ₦500K" },
      { name: "Result & Report Card System", from: "From ₦750K" },
      { name: "Student Attendance", from: "From ₦500K" },
      { name: "Parent Portal", from: "From ₦750K" },
      { name: "Staff & Teacher Management", from: "From ₦500K" },
      { name: "Financial Management", from: "From ₦750K" },
    ],
  },
  faqs: [
    {
      question: "Can we start with just fee management?",
      answer:
        "Yes — and most schools should. Fee management is usually the biggest pain and the fastest win. The system is designed so attendance, results and the parent portal can be added later without starting over.",
    },
    {
      question: "Will our bursar and teachers be able to use it?",
      answer:
        "Yes. We design for the people who will actually use it daily, and implementation includes training your staff. If your bursar can use a phone and a spreadsheet, they can use this.",
    },
    {
      question: "Can parents pay online through the system?",
      answer:
        "Payment gateway integration can be added so parents pay by card or transfer and the balance updates automatically. Gateway fees apply and are explained transparently before you decide.",
    },
    {
      question: "What about our existing student records?",
      answer:
        "We migrate your existing data — student lists, balances brought forward and fee structures — as part of implementation, so you don't start from an empty system.",
    },
    {
      question: "How long does it take to build?",
      answer:
        "A focused fee management system typically takes a few weeks. A complete school platform is delivered in phases so you start using the first modules early rather than waiting for everything.",
    },
  ],
  seo: {
    title: "School Management Software in Nigeria — Fees, Results & Parent Portals",
    description:
      "Custom school management systems for Nigerian schools: fee management, student records, attendance, results, report cards and parent portals — built around how your school runs.",
  },
};
