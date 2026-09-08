/**
 * First-touch marketing attribution.
 *
 * On the visitor's first page view we capture UTM parameters, click IDs,
 * the landing page and the referrer, and persist them in localStorage.
 * When a lead form is submitted (possibly many pages later), the stored
 * attribution is attached to the lead — so a visit that started from a
 * Google Ads click on /industries/schools is still credited correctly.
 */

export interface Attribution {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  gclid: string | null;
  fbclid: string | null;
  landing_page: string | null;
  referrer: string | null;
  first_seen_at: string | null;
}

const STORAGE_KEY = "crift_attribution_v1";

export function emptyAttribution(): Attribution {
  return {
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    utm_term: null,
    utm_content: null,
    gclid: null,
    fbclid: null,
    landing_page: null,
    referrer: null,
    first_seen_at: null,
  };
}

/** Capture attribution on first visit; never overwrite an existing record. */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    const existing = window.localStorage.getItem(STORAGE_KEY);
    const params = new URLSearchParams(window.location.search);
    const hasCampaignParams =
      params.has("utm_source") || params.has("gclid") || params.has("fbclid");

    // First-touch: keep the original record unless a new ad click arrives.
    if (existing && !hasCampaignParams) return;
    if (existing && hasCampaignParams) {
      const parsed = JSON.parse(existing) as Attribution;
      // A previous ad-click attribution stays; organic-then-ad upgrades.
      if (parsed.utm_source || parsed.gclid || parsed.fbclid) return;
    }

    const attribution: Attribution = {
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      utm_term: params.get("utm_term"),
      utm_content: params.get("utm_content"),
      gclid: params.get("gclid"),
      fbclid: params.get("fbclid"),
      landing_page: window.location.pathname,
      referrer: document.referrer || null,
      first_seen_at: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Storage unavailable (private mode, blocked) — attribution is best-effort.
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return emptyAttribution();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyAttribution();
    return { ...emptyAttribution(), ...(JSON.parse(raw) as Attribution) };
  } catch {
    return emptyAttribution();
  }
}

/** Derive a human-readable source/medium for the leads table. */
export function deriveSourceMedium(a: Attribution): {
  source: string;
  medium: string;
} {
  if (a.utm_source) {
    return { source: a.utm_source, medium: a.utm_medium ?? "unknown" };
  }
  if (a.gclid) return { source: "google", medium: "cpc" };
  if (a.fbclid) return { source: "facebook", medium: "paid-social" };
  if (a.referrer) {
    try {
      const host = new URL(a.referrer).hostname.replace(/^www\./, "");
      if (host.includes("google")) return { source: "google", medium: "organic" };
      if (host.includes("bing")) return { source: "bing", medium: "organic" };
      if (host.includes("facebook") || host.includes("instagram")) {
        return { source: host, medium: "social" };
      }
      return { source: host, medium: "referral" };
    } catch {
      return { source: "unknown", medium: "referral" };
    }
  }
  return { source: "direct", medium: "none" };
}
