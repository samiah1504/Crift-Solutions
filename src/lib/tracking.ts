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
  /**
   * Admin-only labels (pixel ID → name) so staff can tell pixels apart.
   * Never sent to the browser: /api/tracking returns only the IDs.
   */
  metaPixelNames: Record<string, string>;
  tiktokPixelNames: Record<string, string>;
}

export const emptyTrackingSettings: TrackingSettings = {
  gaId: null,
  metaPixelIds: [],
  tiktokPixelIds: [],
  metaPixelNames: {},
  tiktokPixelNames: {},
};

export const MAX_PIXEL_NAME_LENGTH = 60;

export function cleanPixelName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.replace(/\s+/g, " ").trim().slice(0, MAX_PIXEL_NAME_LENGTH);
  return name || null;
}

function cleanNames(
  raw: unknown,
  ids: string[]
): Record<string, string> {
  const names: Record<string, string> = {};
  if (!raw || typeof raw !== "object") return names;
  for (const id of ids) {
    const name = cleanPixelName((raw as Record<string, unknown>)[id]);
    if (name) names[id] = name;
  }
  return names;
}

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
  const metaPixelIds = cleanList(value.metaPixelIds, cleanMetaPixelId, MAX_META_PIXELS);
  const tiktokPixelIds = cleanList(value.tiktokPixelIds, cleanTikTokPixelId, MAX_TIKTOK_PIXELS);
  return {
    gaId: cleanGaId(value.gaId),
    metaPixelIds,
    tiktokPixelIds,
    metaPixelNames: cleanNames(value.metaPixelNames, metaPixelIds),
    tiktokPixelNames: cleanNames(value.tiktokPixelNames, tiktokPixelIds),
  };
}

/* ---- Server-side secrets (never sent to the browser) ---- */

/**
 * Stored under a separate site_settings key so /api/tracking — which only
 * reads TRACKING_SETTINGS_KEY — can never expose them. Readable only by
 * signed-in admins (RLS) and the server's service role.
 */
export const TRACKING_SECRETS_KEY = "tracking_secrets";

export interface TrackingSecrets {
  /** Meta Pixel ID → Conversions API access token. */
  metaCapiTokens: Record<string, string>;
  /** Optional Events Manager "Test events" code, for checking the setup. */
  metaTestEventCode: string | null;
}

export const emptyTrackingSecrets: TrackingSecrets = {
  metaCapiTokens: {},
  metaTestEventCode: null,
};

/** Meta access tokens are long opaque strings of letters and digits. */
export const META_TOKEN_PATTERN = /^[A-Za-z0-9_-]{30,600}$/;
/** Test event codes look like TEST12345. */
export const META_TEST_CODE_PATTERN = /^[A-Z0-9]{4,30}$/;

export function cleanMetaToken(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const token = value.replace(/\s+/g, "");
  return META_TOKEN_PATTERN.test(token) ? token : null;
}

export function cleanMetaTestCode(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const code = value.trim().toUpperCase();
  return META_TEST_CODE_PATTERN.test(code) ? code : null;
}

export function parseTrackingSecrets(raw: unknown): TrackingSecrets {
  if (!raw || typeof raw !== "object") return emptyTrackingSecrets;
  const value = raw as Record<string, unknown>;
  const tokens: Record<string, string> = {};
  if (value.metaCapiTokens && typeof value.metaCapiTokens === "object") {
    for (const [pixelId, token] of Object.entries(value.metaCapiTokens as Record<string, unknown>)) {
      const id = cleanMetaPixelId(pixelId);
      const clean = cleanMetaToken(token);
      if (id && clean) tokens[id] = clean;
    }
  }
  return {
    metaCapiTokens: tokens,
    metaTestEventCode: cleanMetaTestCode(value.metaTestEventCode),
  };
}

/** Last 4 characters, for showing that a token is saved without revealing it. */
export function maskToken(token: string): string {
  return `••••${token.slice(-4)}`;
}
