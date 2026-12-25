import { z } from "zod";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";

/** Budget options shown on the form and validated on the server. */
export const budgetRanges = [
  "₦500K–₦1M",
  "₦1M–₦3M",
  "₦3M–₦5M",
  "₦5M–₦10M",
  "₦10M–₦15M",
  "₦15M+",
] as const;

/** Problem areas offered as quick-select options on the diagnosis form. */
export const problemAreas = [
  "Staff accountability",
  "Inventory",
  "Orders",
  "Customers",
  "Payments",
  "Invoicing",
  "Accounting",
  "Procurement",
  "Projects",
  "Attendance",
  "Reporting",
  "Branches",
  "Delivery",
  "I don't know yet",
] as const;

export const companySizes = [
  "Just me",
  "2–5 people",
  "6–20 people",
  "21–50 people",
  "51–200 people",
  "200+ people",
] as const;

const industrySlugs = industries.map((i) => i.slug);
const solutionSlugs = solutions.map((s) => s.slug);

/**
 * Shared between the client form (react-hook-form resolver) and the API
 * route (server-side validation) so the two can never drift apart.
 */
const leadBaseSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(120),
  company_name: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[+\d][\d\s\-()]+$/, "Please enter a valid phone number"),
  industry: z
    .string()
    .refine((v) => v === "" || industrySlugs.includes(v), "Unknown industry")
    .optional()
    .or(z.literal("")),
  company_size: z.enum(companySizes).optional().or(z.literal("")),
  current_tools: z.string().trim().max(500).optional().or(z.literal("")),
  problem_areas: z.array(z.enum(problemAreas)).max(14).optional(),
  problems: z.string().trim().max(3000).optional().or(z.literal("")),
  interested_solutions: z
    .array(z.string().refine((v) => solutionSlugs.includes(v), "Unknown solution"))
    .max(12)
    .optional(),
  budget_range: z.enum(budgetRanges).optional().or(z.literal("")),
  message: z.string().trim().max(3000).optional().or(z.literal("")),

  // Honeypot — humans never see or fill this field. Deliberately accepts
  // any value so bots that fill it get a fake success (see the API route)
  // instead of a validation error that reveals the trap.
  website: z.string().max(200).optional().or(z.literal("")),

  // Attribution (set programmatically, not user-visible)
  attribution: z
    .object({
      utm_source: z.string().max(200).nullable().optional(),
      utm_medium: z.string().max(200).nullable().optional(),
      utm_campaign: z.string().max(200).nullable().optional(),
      utm_term: z.string().max(200).nullable().optional(),
      utm_content: z.string().max(200).nullable().optional(),
      gclid: z.string().max(300).nullable().optional(),
      fbclid: z.string().max(300).nullable().optional(),
      landing_page: z.string().max(500).nullable().optional(),
      referrer: z.string().max(500).nullable().optional(),
      first_seen_at: z.string().max(40).nullable().optional(),
    })
    .optional(),

  // Shared browser/server event ID so Meta deduplicates the Lead event
  // sent by the Pixel and by the Conversions API.
  event_id: z
    .string()
    .regex(/^[A-Za-z0-9-]{8,64}$/)
    .optional(),
});

/**
 * A lead must describe its problem somehow: either quick-select problem
 * areas, a free-text description, or both.
 */
export const leadSchema = leadBaseSchema.superRefine((data, ctx) => {
  const hasAreas = (data.problem_areas?.length ?? 0) > 0;
  const hasText = (data.problems?.trim().length ?? 0) >= 10;
  if (!hasAreas && !hasText) {
    ctx.addIssue({
      code: "custom",
      path: ["problems"],
      message:
        "Pick at least one problem above, or tell us in a sentence or two what isn't working",
    });
  }
});

export type LeadInput = z.infer<typeof leadSchema>;

export const leadStatuses = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
] as const;

export type LeadStatus = (typeof leadStatuses)[number];

export interface LeadRecord {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  company_name: string | null;
  email: string;
  phone: string | null;
  industry: string | null;
  company_size: string | null;
  current_tools: string | null;
  problems: string | null;
  interested_solutions: string[];
  budget_range: string | null;
  message: string | null;
  source: string | null;
  medium: string | null;
  campaign: string | null;
  landing_page: string | null;
  referrer: string | null;
  status: LeadStatus;
  notes: string | null;
}
