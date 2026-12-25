/**
 * Client-side analytics event helpers.
 *
 * Events go to (when configured in /admin/tracking or via env vars):
 *  - GA4 / Google Ads via gtag
 *  - Google Tag Manager via dataLayer
 *  - Meta Pixel(s) via fbq
 *  - TikTok Pixel(s) via ttq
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
    ttq?: {
      track: (...args: unknown[]) => void;
      page: () => void;
    };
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

export function trackMeta(
  event: string,
  params: EventParams = {},
  eventId?: string
): void {
  if (typeof window === "undefined") return;
  try {
    const standard = ["Lead", "Contact", "ViewContent", "InitiateCheckout"];
    const options = eventId ? { eventID: eventId } : undefined;
    if (standard.includes(event)) {
      window.fbq?.("track", event, params, options);
    } else {
      window.fbq?.("trackCustom", event, params, options);
    }
  } catch {
    // no-op
  }
}

export function trackTikTok(
  event: string,
  params: EventParams = {},
  eventId?: string
): void {
  if (typeof window === "undefined") return;
  try {
    if (eventId) window.ttq?.track(event, params, { event_id: eventId });
    else window.ttq?.track(event, params);
  } catch {
    // no-op
  }
}

/** Page view after a client-side navigation, sent to every tool. */
export function trackPageView(path: string): void {
  track("page_view", { page_path: path });
  try {
    window.fbq?.("track", "PageView");
    window.ttq?.page();
  } catch {
    // no-op
  }
}

/* ---- Meaningful events, per the measurement plan ---- */

export function trackViewIndustry(industry: string, slug: string): void {
  track("view_industry", { industry, industry_slug: slug });
  trackMeta("ViewContent", { content_category: "industry", content_name: slug });
  trackTikTok("ViewContent", { content_type: "industry", content_id: slug });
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
  trackTikTok("Contact", { description: "whatsapp" });
}

export function trackClickPhone(location: string): void {
  track("click_phone", { location });
  trackMeta("Contact", { method: "phone" });
  trackTikTok("Contact", { description: "phone" });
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
  /** Shared with the server-side Conversions API event for deduplication. */
  eventId?: string;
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
  trackMeta(
    "Lead",
    {
      content_category: details.industry,
      content_name: details.solutions?.join(","),
    },
    details.eventId
  );
  trackTikTok(
    "SubmitForm",
    {
      content_type: "lead",
      content_id: details.industry,
    },
    details.eventId
  );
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
