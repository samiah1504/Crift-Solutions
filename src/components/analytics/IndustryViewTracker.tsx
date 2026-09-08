"use client";

import { useEffect } from "react";
import { trackViewIndustry } from "@/lib/analytics";

export function IndustryViewTracker({
  industry,
  slug,
}: {
  industry: string;
  slug: string;
}) {
  useEffect(() => {
    trackViewIndustry(industry, slug);
  }, [industry, slug]);
  return null;
}
