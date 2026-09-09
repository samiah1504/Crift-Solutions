/**
 * Client-side analytics event helpers.
 *
 * Events go to (when configured via env vars):
 *  - GA4 / Google Ads via gtag
 *  - Google Tag Manager via dataLayer
 *  - Meta Pixel via fbq
 *
 * IMPORTANT: never pass names, phone numbers, email addresses or any other
 * personal information into these functions. Events carry only behavioural
 * parameters (industry, budget range, solution slugs, page paths).
 */

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer?.push({ event, ...params });
    window.gtag?.("event", event, params);
  } catch {
    // Analytics must never break the page.
  }
}

export function trackMeta(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  try {
    const standard = ["Lead", "Contact", "ViewContent", "InitiateCheckout"];
    if (standard.includes(event)) {
      window.fbq?.("track", event, params);
    } else {
      window.fbq?.("trackCustom", event, params);
    }
  } catch {
    // no-op
  }
}

/* ---- Meaningful events, per the measurement plan ---- */

export function trackViewIndustry(industry: string, slug: string): void {
  track("view_industry", { industry, industry_slug: slug });
  trackMeta("ViewContent", { content_category: "industry", content_name: slug });
}

export function trackViewSolution(solution: string, slug: string): void {
  track("view_solution", { solution, solution_slug: slug });
}

export function trackViewPricing(): void {
  track("view_pricing");
}

export function trackClickWhatsApp(location: string): void {
  track("click_whatsapp", { location });
  trackMeta("Contact", { method: "whatsapp" });
}

export function trackClickPhone(location: string): void {
  track("click_phone", { location });
  trackMeta("Contact", { method: "phone" });
}

export function trackClickConsultation(location: string): void {
  track("click_consultation", { location });
}

export function trackConsultationStarted(location: string): void {
  track("consultation_started", { location });
}

export function trackConsultationSubmitted(details: {
  industry?: string;
  budget?: string;
}): void {
  track("consultation_submitted", details);
}

export function trackLeadStarted(): void {
  track("lead_started");
  trackMeta("InitiateCheckout", { content_category: "lead_form" });
}

export function trackBudgetSelected(budget: string): void {
  track("budget_selected", { budget });
}

export function trackSolutionSelected(solution: string): void {
  track("solution_selected", { solution });
}

export function trackLeadSubmitted(details: {
  industry?: string;
  budget?: string;
  solutions?: string[];
  source?: string;
  landing_page?: string;
}): void {
  const params: EventParams = {
    industry: details.industry,
    budget: details.budget,
    solution: details.solutions?.join(","),
    source: details.source,
    landing_page: details.landing_page ?? undefined,
  };
  track("lead_submitted", params);
  // GA4 recommended event for lead reporting + Google Ads conversions.
  track("generate_lead", params);
  trackMeta("Lead", {
    content_category: details.industry,
    content_name: details.solutions?.join(","),
  });
  fireGoogleAdsConversion();
}

/**
 * Google Ads conversion. Configure via:
 *   NEXT_PUBLIC_GOOGLE_ADS_ID            e.g. AW-XXXXXXXXX
 *   NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID e.g. AW-XXXXXXXXX/AbCdEfGhIj
 */
export function fireGoogleAdsConversion(): void {
  const conversionId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
  if (!conversionId) return;
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "conversion", { send_to: conversionId });
  } catch {
    // no-op
  }
}
