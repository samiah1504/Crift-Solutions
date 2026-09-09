import { getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";

/**
 * Deterministic system recommendation shown after the lead form is
 * submitted, based on industry + selected solutions + budget.
 * Intentionally simple rules — no AI, fully predictable.
 */

export interface Recommendation {
  headline: string;
  systems: string[];
  advice: string;
}

/** Sensible starting modules per industry when the visitor picked none. */
const industryDefaults: Record<string, string[]> = {
  schools: ["invoicing", "financial-management", "client-portal"],
  "hospitals-clinics": ["customer-management", "invoicing", "staff-management"],
  retail: ["inventory-management", "staff-management", "invoicing"],
  "online-sellers": ["order-management", "inventory-management", "customer-management"],
  "fashion-houses": ["order-management", "customer-management", "invoicing"],
  "food-production": ["inventory-management", "production-management", "profitability"],
  "real-estate": ["customer-management", "invoicing", "document-management"],
  "hajj-umrah": ["customer-management", "invoicing", "document-management"],
  "interior-design": ["project-management", "invoicing", "profitability"],
  construction: ["project-management", "inventory-management", "expenses"],
  "logistics-distribution": ["order-management", "delivery-management", "invoicing"],
  restaurants: ["inventory-management", "expenses", "staff-management"],
  "salons-beauty": ["customer-management", "staff-management", "invoicing"],
  manufacturing: ["inventory-management", "production-management", "profitability"],
  "professional-services": ["project-management", "invoicing", "customer-management"],
  ecommerce: ["order-management", "inventory-management", "financial-management"],
};

const smallBudgets = new Set(["₦500K–₦1M", "₦1M–₦3M"]);
const largeBudgets = new Set(["₦10M–₦15M", "₦15M+"]);

/** Diagnosis-form problem areas mapped to the systems that answer them. */
const problemAreaSolutions: Record<string, string> = {
  "Staff accountability": "staff-management",
  Inventory: "inventory-management",
  Orders: "order-management",
  Customers: "customer-management",
  Payments: "invoicing",
  Invoicing: "invoicing",
  Accounting: "financial-management",
  Procurement: "procurement",
  Projects: "project-management",
  Attendance: "attendance",
  Reporting: "reporting",
  Branches: "business-dashboards",
  Delivery: "delivery-management",
};

export function buildRecommendation(input: {
  industry?: string;
  interestedSolutions: string[];
  problemAreas?: string[];
  budget?: string;
}): Recommendation {
  const industry = input.industry ? getIndustry(input.industry) : undefined;

  const fromProblemAreas = [
    ...new Set(
      (input.problemAreas ?? [])
        .map((area) => problemAreaSolutions[area])
        .filter((slug): slug is string => Boolean(slug))
    ),
  ];

  const slugs =
    input.interestedSolutions.length > 0
      ? input.interestedSolutions
      : fromProblemAreas.length > 0
        ? fromProblemAreas
        : (industryDefaults[input.industry ?? ""] ?? [
            "business-dashboards",
            "invoicing",
            "staff-management",
          ]);

  const names = slugs
    .map((slug) => getSolution(slug)?.name)
    .filter((n): n is string => Boolean(n))
    .slice(0, 6);

  const manySystems = slugs.length >= 4;
  const smallBudget = input.budget ? smallBudgets.has(input.budget) : false;
  const largeBudget = input.budget ? largeBudgets.has(input.budget) : false;

  let advice: string;
  if (manySystems && smallBudget) {
    advice =
      "You've selected several systems with a focused budget. Our honest advice: start with the one or two modules causing the biggest problem, built so the rest can connect later. You may not need a complete system yet.";
  } else if (manySystems || largeBudget) {
    advice =
      "Based on your answers, a connected business management system may be more suitable than separate tools — several of your needs share the same data and work better as one platform, delivered in phases.";
  } else if (smallBudget) {
    advice =
      "A focused tool is the right starting point at this stage. It solves the immediate problem properly, and every Crift system is built so more modules can connect as your business grows.";
  } else {
    advice =
      "Based on what you've told us, you may not need a complete system yet — starting with these connected modules covers your immediate needs, with room to grow.";
  }

  const headline = industry
    ? `Based on your answers, your ${industry.shortName.toLowerCase()} business may benefit from:`
    : "Based on your answers, you may benefit from:";

  return { headline, systems: names, advice };
}
