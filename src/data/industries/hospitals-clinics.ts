import type { Industry } from "../types";

export const hospitalsClinics: Industry = {
  slug: "hospitals-clinics",
  name: "Hospitals & Clinics",
  shortName: "Hospitals & Clinics",
  cardHook:
    "Patients, appointments, billing, staff and records — managed, not scattered.",
  hero: {
    headline: "Your clinic needs more than patient records.",
    subheadline:
      "Appointments, billing, staff, pharmacy stock, follow-ups and patient files — administrative systems built around how your clinic actually runs.",
  },
  understanding:
    "Patient folders pile up at the front desk. Appointments live in a diary, follow-ups depend on someone remembering, billing is reconstructed from slips of paper, and the pharmacy runs out of items nobody flagged. Your clinical work may be excellent — but the administration around it is running on memory and paper. We build the management systems around your clinical work: scheduling, records, billing, stock and staff. We do not build diagnostic or clinical decision-making software.",
  problems: [
    {
      pain: "Patient files are paper folders that take minutes to find — or get lost.",
      answer: "Patient Records with searchable histories and visit notes",
    },
    {
      pain: "Follow-up visits depend on the patient remembering to come back.",
      answer: "Follow-up Management with automatic reminders",
    },
    {
      pain: "Billing is reconstructed at the end from slips and memory.",
      answer: "Billing & Invoicing tied to every visit and service",
    },
    {
      pain: "Antenatal patients need a visit schedule nobody is tracking.",
      answer: "Prenatal/Antenatal Management with visit schedules and reminders",
    },
    {
      pain: "The pharmacy runs out of essential items without warning.",
      answer: "Pharmacy Inventory with stock levels and low-stock alerts",
    },
    {
      pain: "Family members are treated as strangers on every visit.",
      answer: "Family/Household Tracking linking related patients",
    },
  ],
  systems: [
    {
      name: "Complete Hospital Management System",
      description:
        "Patients, appointments, billing, pharmacy, staff and management dashboards connected.",
    },
    {
      name: "Patient Management",
      description:
        "Patient registration, profiles, visit history and documents.",
    },
    {
      name: "Appointments & Scheduling",
      description:
        "Bookings, doctor schedules, queues and automatic reminders.",
    },
    {
      name: "Patient Records",
      description:
        "Administrative visit records, notes and attachments per patient.",
    },
    {
      name: "Billing & Invoicing",
      description:
        "Services billed per visit, payments recorded, balances tracked.",
    },
    {
      name: "Prenatal / Antenatal Management",
      description:
        "Visit schedules, records, tests, reminders and billing for expectant mothers.",
    },
    {
      name: "Family / Household Tracking",
      description:
        "Household profiles linking family members, visits and billing.",
    },
    {
      name: "Pharmacy & Inventory",
      description:
        "Drug and consumable stock with dispensing records and alerts.",
    },
    {
      name: "Laboratory Workflow",
      description:
        "Test requests, status tracking and result delivery workflow.",
    },
    {
      name: "Doctor & Staff Management",
      description:
        "Staff records, schedules, roles and access controls.",
    },
    {
      name: "Follow-up Management",
      description:
        "Scheduled follow-ups with reminders so patients return when they should.",
    },
    {
      name: "Patient Portal",
      description:
        "Patients see appointments, bills and documents you choose to share.",
    },
    {
      name: "Financial Management",
      description:
        "Income by service and department, expenses and balances.",
    },
    {
      name: "Management Dashboard",
      description:
        "Visits, revenue, outstanding bills and stock at a glance.",
    },
  ],
  featured: {
    name: "Prenatal / Antenatal Management",
    intro:
      "Antenatal care is a schedule — and a schedule is exactly what software manages well. Every expectant mother, every visit, every test, on time.",
    features: [
      "Patient profile with pregnancy history",
      "Full appointment schedule for the pregnancy",
      "Visit records with notes and attached documents",
      "Tests requested and completed per visit",
      "Automatic visit reminders by SMS or WhatsApp",
      "Missed-visit follow-up lists for your staff",
      "Billing per visit or per package",
      "Staff access controls so records stay confidential",
    ],
  },
  workflow: {
    title: "A patient visit, without the paper chase",
    steps: [
      { label: "Registration", detail: "New patient or existing file found in seconds" },
      { label: "Appointment", detail: "Booked with reminders sent automatically" },
      { label: "Consultation", detail: "Visit recorded against the patient's file" },
      { label: "Tests", detail: "Lab requests tracked to completion" },
      { label: "Pharmacy", detail: "Items dispensed and deducted from stock" },
      { label: "Billing", detail: "Every service billed, payment recorded" },
      { label: "Follow-up", detail: "Next visit scheduled with automatic reminder" },
    ],
  },
  portal: {
    name: "Patient Portal",
    audience: "patients",
    features: [
      "Upcoming appointments and reminders",
      "Bills and payment history",
      "Documents the clinic chooses to share",
      "Requests for new appointments",
    ],
  },
  dashboard: {
    title: "Clinic Dashboard",
    stats: [
      { label: "Visits this week", value: "312" },
      { label: "Revenue this month", value: "₦11.4M", tone: "accent" },
      { label: "Outstanding bills", value: "₦2.1M", tone: "warn" },
      { label: "Appointments tomorrow", value: "47" },
      { label: "Low-stock items", value: "9", tone: "warn" },
    ],
  },
  pricing: {
    focusedLabel: "Focused systems (e.g. appointments + billing)",
    focusedRange: "From ₦750K",
    completeLabel: "Complete hospital management system",
    completeRange: "₦5M – ₦20M+",
    note: "Pricing depends heavily on departments, user counts and access-control requirements.",
    modules: [
      { name: "Appointments & Scheduling", from: "From ₦750K" },
      { name: "Patient Records & Registration", from: "From ₦1M" },
      { name: "Billing & Invoicing", from: "From ₦750K" },
      { name: "Pharmacy Inventory", from: "From ₦750K" },
      { name: "Antenatal Management", from: "From ₦1M" },
      { name: "Staff Management", from: "From ₦500K" },
    ],
  },
  faqs: [
    {
      question: "Is this an electronic medical records (EMR) system?",
      answer:
        "We build administrative and management systems: registration, scheduling, visit records, billing, stock and staff. We do not build clinical decision-making or diagnostic software, and the system never replaces clinical judgement.",
    },
    {
      question: "How is patient confidentiality handled?",
      answer:
        "Access is role-based: front desk, nurses, doctors, pharmacy and management each see only what their role requires. Every sensitive action is logged.",
    },
    {
      question: "Can we start with just appointments and billing?",
      answer:
        "Yes. Appointments plus billing is a common starting point — it removes the paper chase at the front desk first, and records, pharmacy and portals can be added later.",
    },
    {
      question: "Does it work across multiple branches?",
      answer:
        "Yes. Multi-branch clinics can share patient records centrally while reporting revenue and stock per branch.",
    },
    {
      question: "What happens to our existing paper records?",
      answer:
        "You don't need to digitise years of archives to start. Most clinics begin with new visits in the system and migrate active patients' key details during implementation.",
    },
  ],
  seo: {
    title: "Hospital & Clinic Management Software in Nigeria",
    description:
      "Custom clinic and hospital management systems in Nigeria: appointments, patient records, billing, pharmacy inventory, antenatal scheduling and staff management — administrative software built around your clinic.",
  },
};
