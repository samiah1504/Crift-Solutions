/**
 * Tracking IDs managed from the admin area (/admin/tracking).
 *
 * Stored in Supabase `site_settings` under the key "tracking" and served
 * to the browser by /api/tracking. IDs end up inside inline <script>
 * snippets, so every value is validated against a strict pattern both
 * when saving and when serving — anything else is dropped.
 */

export const MAX_META_PIXELS = 4;
export const MAX_TIKTOK_PIXELS = 4;
export const TRACKING_SETTINGS_KEY = "tracking";

export interface TrackingSettings {
  gaId: string | null;
  metaPixelIds: string[];
  tiktokPixelIds: string[];
}

export const emptyTrackingSettings: TrackingSettings = {
  gaId: null,
  metaPixelIds: [],
  tiktokPixelIds: [],
};

/** GA4 measurement ID, e.g. G-AB12CD34EF */
export const GA_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/;
/** Meta Pixel / dataset ID: digits only, e.g. 1234567890123456 */
export const META_PIXEL_PATTERN = /^\d{6,20}$/;
/** TikTok Pixel ID, e.g. CABC123DEF456GHI789J */
export const TIKTOK_PIXEL_PATTERN = /^[A-Z0-9]{10,30}$/;

export function cleanGaId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const id = value.trim().toUpperCase();
  return GA_ID_PATTERN.test(id) ? id : null;
}

export function cleanMetaPixelId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const id = value.trim();
  return META_PIXEL_PATTERN.test(id) ? id : null;
}

export function cleanTikTokPixelId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const id = value.trim().toUpperCase();
  return TIKTOK_PIXEL_PATTERN.test(id) ? id : null;
}

function cleanList(
  values: unknown,
  clean: (v: unknown) => string | null,
  max: number
): string[] {
  if (!Array.isArray(values)) return [];
  const ids = values.map(clean).filter((id): id is string => id !== null);
  return [...new Set(ids)].slice(0, max);
}

/** Normalise whatever is stored in the database into safe settings. */
export function parseTrackingSettings(raw: unknown): TrackingSettings {
  if (!raw || typeof raw !== "object") return emptyTrackingSettings;
  const value = raw as Record<string, unknown>;
  return {
    gaId: cleanGaId(value.gaId),
    metaPixelIds: cleanList(value.metaPixelIds, cleanMetaPixelId, MAX_META_PIXELS),
    tiktokPixelIds: cleanList(value.tiktokPixelIds, cleanTikTokPixelId, MAX_TIKTOK_PIXELS),
  };
}
