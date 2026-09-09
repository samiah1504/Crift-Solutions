/**
 * Content types for the public site.
 *
 * Public content is structured TypeScript data for v1 (fast, versioned,
 * type-safe). The shapes below mirror the Supabase `industries` and
 * `solutions` tables so content can move into the database later without
 * rewriting the pages.
 */

export interface Solution {
  slug: string;
  name: string;
  category: SolutionCategory;
  /** One-line answer to a business problem, not a feature list. */
  promise: string;
  /** What the system actually does, in plain business language. */
  description: string;
  icon: string; // lucide icon name, resolved in SolutionIcon component
}

export type SolutionCategory =
  | "operations"
  | "people"
  | "money"
  | "customers"
  | "control"
  | "automation";

export interface WorkflowStep {
  label: string;
  detail?: string;
}

export interface IndustryProblem {
  /** The thought in the owner's head, in their words. */
  pain: string;
  /** The system that answers it. */
  answer: string;
}

export interface IndustrySystem {
  name: string;
  description: string;
}

export interface DashboardStat {
  label: string;
  value: string;
  tone?: "default" | "accent" | "warn";
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface IndustryPortal {
  name: string; // e.g. "Parent Portal", "Pilgrim Portal"
  audience: string; // e.g. "parents", "pilgrims"
  features: string[];
}

export interface Industry {
  slug: string;
  name: string;
  /** Short name used on cards and in navigation. */
  shortName: string;
  /** One specific problem statement for the industry card. */
  cardHook: string;
  hero: {
    headline: string;
    subheadline: string;
  };
  /** Intro paragraph that shows we understand the operation. */
  understanding: string;
  problems: IndustryProblem[];
  systems: IndustrySystem[];
  /** A featured system explained in depth. */
  featured: {
    name: string;
    intro: string;
    features: string[];
  };
  workflow: {
    title: string;
    steps: WorkflowStep[];
  };
  portal?: IndustryPortal;
  dashboard: {
    title: string;
    stats: DashboardStat[];
  };
  pricing: {
    focusedLabel: string;
    focusedRange: string;
    completeLabel: string;
    completeRange: string;
    note?: string;
    /** Indicative "From ₦X" prices for individual systems. */
    modules?: { name: string; from: string }[];
  };
  faqs: FAQItem[];
  seo: {
    title: string;
    description: string;
  };
}
