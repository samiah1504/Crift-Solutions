"use client";

import { useEffect } from "react";
import { trackViewPricing } from "@/lib/analytics";

export function PricingViewTracker() {
  useEffect(() => {
    trackViewPricing();
  }, []);
  return null;
}
