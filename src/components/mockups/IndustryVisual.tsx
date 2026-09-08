import {
  Armchair,
  Building2,
  GraduationCap,
  HardHat,
  Landmark,
  MoonStar,
  Scissors,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stethoscope,
  Store,
  Truck,
  UtensilsCrossed,
  Wheat,
  Briefcase,
  Factory,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Abstract industry visual used on cards and heroes.
 *
 * Deliberately illustrative rather than stock photography: a quiet
 * dashboard-like composition in brand colours with an industry icon.
 * Replace with real imagery per industry later by swapping this component.
 */

const visuals: Record<string, { icon: LucideIcon; label: string }> = {
  schools: { icon: GraduationCap, label: "Schools" },
  "hospitals-clinics": { icon: Stethoscope, label: "Hospitals & clinics" },
  retail: { icon: Store, label: "Retail" },
  "online-sellers": { icon: Smartphone, label: "Online sellers" },
  "fashion-houses": { icon: Scissors, label: "Fashion" },
  "food-production": { icon: Wheat, label: "Food production" },
  "real-estate": { icon: Building2, label: "Real estate" },
  "hajj-umrah": { icon: MoonStar, label: "Hajj & Umrah" },
  "interior-design": { icon: Armchair, label: "Interior design" },
  construction: { icon: HardHat, label: "Construction" },
  "logistics-distribution": { icon: Truck, label: "Logistics" },
  restaurants: { icon: UtensilsCrossed, label: "Restaurants" },
  "salons-beauty": { icon: Sparkles, label: "Salons & beauty" },
  manufacturing: { icon: Factory, label: "Manufacturing" },
  "professional-services": { icon: Briefcase, label: "Professional services" },
  ecommerce: { icon: ShoppingBag, label: "E-commerce" },
  other: { icon: Globe, label: "Other businesses" },
};

const fallback = { icon: Landmark, label: "Business" };

export function IndustryVisual({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const { icon: Icon } = visuals[slug] ?? fallback;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex h-36 items-center justify-center overflow-hidden bg-espresso",
        className
      )}
    >
      {/* quiet dashboard-like backdrop */}
      <div className="absolute inset-0 opacity-[0.16]">
        <div className="absolute left-4 top-4 h-2 w-16 rounded bg-cream" />
        <div className="absolute left-4 top-9 h-8 w-24 rounded bg-dustyblue" />
        <div className="absolute left-32 top-9 h-8 w-16 rounded bg-mustard" />
        <div className="absolute bottom-4 left-4 right-4 h-10 rounded bg-cream/60" />
      </div>
      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-mustard shadow-card">
        <Icon className="h-8 w-8 text-espresso" />
      </span>
    </div>
  );
}
