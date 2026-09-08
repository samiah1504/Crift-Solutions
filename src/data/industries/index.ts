import type { Industry } from "../types";
import { schools } from "./schools";
import { hospitalsClinics } from "./hospitals-clinics";
import { retail } from "./retail";
import { onlineSellers } from "./online-sellers";
import { fashionHouses } from "./fashion-houses";
import { foodProduction } from "./food-production";
import { realEstate } from "./real-estate";
import { hajjUmrah } from "./hajj-umrah";
import { interiorDesign } from "./interior-design";
import { construction } from "./construction";
import { logisticsDistribution } from "./logistics-distribution";
import { restaurants } from "./restaurants";
import { salonsBeauty } from "./salons-beauty";
import { manufacturing } from "./manufacturing";
import { professionalServices } from "./professional-services";
import { ecommerce } from "./ecommerce";
import { other } from "./other";

/**
 * All industries, in display order. Adding a new industry is a matter of
 * creating a content file and appending it here — the dynamic route,
 * sitemap and navigation pick it up automatically.
 */
export const industries: Industry[] = [
  schools,
  hospitalsClinics,
  retail,
  onlineSellers,
  fashionHouses,
  foodProduction,
  realEstate,
  hajjUmrah,
  interiorDesign,
  construction,
  logisticsDistribution,
  restaurants,
  salonsBeauty,
  manufacturing,
  professionalServices,
  ecommerce,
  other,
];

/** Industries shown on cards/grids (excludes the catch-all "other"). */
export const listedIndustries = industries.filter((i) => i.slug !== "other");

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export const industrySlugs = industries.map((i) => i.slug);
