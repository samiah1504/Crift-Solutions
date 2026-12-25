"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  MAX_META_PIXELS,
  MAX_TIKTOK_PIXELS,
  TRACKING_SECRETS_KEY,
  TRACKING_SETTINGS_KEY,
  cleanGaId,
  cleanMetaPixelId,
  cleanMetaTestCode,
  cleanMetaToken,
  cleanPixelName,
  cleanTikTokPixelId,
  parseTrackingSecrets,
  type TrackingSecrets,
  type TrackingSettings,
} from "@/lib/tracking";

export interface SaveTrackingState {
  status: "idle" | "saved" | "error";
  message?: string;
  /** Field name → error message, for inputs that failed validation. */
  errors?: Record<string, string>;
}

const field = (formData: FormData, name: string) =>
  String(formData.get(name) ?? "").trim();

/**
 * Saves tracking IDs (public) and Conversions API tokens (secret) as two
 * separate site_settings rows. Auth is enforced by the /admin proxy, an
 * explicit user check here, and RLS on site_settings (authenticated only).
 *
 * A token box left empty keeps the token already saved for that Pixel ID;
 * tokens are keyed by Pixel ID so one can never be sent to the wrong pixel.
 */
export async function saveTrackingSettings(
  _prev: SaveTrackingState,
  formData: FormData
): Promise<SaveTrackingState> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { status: "error", message: "Supabase is not configured." };
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { status: "error", message: "Your session has expired. Please sign in again." };
  }

  const { data: existingRow, error: readError } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", TRACKING_SECRETS_KEY)
    .maybeSingle();
  if (readError) {
    return { status: "error", message: `Could not load saved tokens: ${readError.message}` };
  }
  const existingSecrets = parseTrackingSecrets(existingRow?.value);

  const errors: Record<string, string> = {};

  const rawGa = field(formData, "ga_id");
  const gaId = rawGa ? cleanGaId(rawGa) : null;
  if (rawGa && !gaId) {
    errors.ga_id = "Google Analytics IDs start with G- (e.g. G-AB12CD34EF).";
  }

  // ---- Meta pixels: name, ID and optional Conversions API token ----
  const metaPixelIds: string[] = [];
  const metaPixelNames: Record<string, string> = {};
  const metaCapiTokens: Record<string, string> = {};
  for (let i = 0; i < MAX_META_PIXELS; i++) {
    const rawId = field(formData, `meta_${i}`);
    const rawToken = field(formData, `meta_token_${i}`);
    const clearToken = formData.get(`meta_token_clear_${i}`) === "on";
    const name = cleanPixelName(formData.get(`meta_name_${i}`));

    if (!rawId) {
      if (rawToken) errors[`meta_${i}`] = "Add the Pixel ID this token belongs to.";
      continue;
    }
    const id = cleanMetaPixelId(rawId);
    if (!id) {
      errors[`meta_${i}`] = "Meta Pixel IDs are numbers only (e.g. 1234567890123456).";
      continue;
    }
    if (metaPixelIds.includes(id)) {
      errors[`meta_${i}`] = "This Pixel ID is already added above.";
      continue;
    }
    metaPixelIds.push(id);
    if (name) metaPixelNames[id] = name;

    if (rawToken) {
      const token = cleanMetaToken(rawToken);
      if (token) metaCapiTokens[id] = token;
      else errors[`meta_token_${i}`] = "This doesn't look like a Conversions API access token. Copy it again from Events Manager.";
    } else if (!clearToken && existingSecrets.metaCapiTokens[id]) {
      metaCapiTokens[id] = existingSecrets.metaCapiTokens[id];
    }
  }

  const rawTestCode = field(formData, "meta_test_code");
  const metaTestEventCode = rawTestCode ? cleanMetaTestCode(rawTestCode) : null;
  if (rawTestCode && !metaTestEventCode) {
    errors.meta_test_code = "Test codes look like TEST12345.";
  }

  // ---- TikTok pixels: name and ID ----
  const tiktokPixelIds: string[] = [];
  const tiktokPixelNames: Record<string, string> = {};
  for (let i = 0; i < MAX_TIKTOK_PIXELS; i++) {
    const rawId = field(formData, `tiktok_${i}`);
    if (!rawId) continue;
    const id = cleanTikTokPixelId(rawId);
    if (!id) {
      errors[`tiktok_${i}`] = "This doesn't look like a valid TikTok Pixel ID.";
      continue;
    }
    if (tiktokPixelIds.includes(id)) {
      errors[`tiktok_${i}`] = "This Pixel ID is already added above.";
      continue;
    }
    tiktokPixelIds.push(id);
    const name = cleanPixelName(formData.get(`tiktok_name_${i}`));
    if (name) tiktokPixelNames[id] = name;
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Nothing was saved. Please fix the highlighted fields.", errors };
  }

  const settings: TrackingSettings = {
    gaId,
    metaPixelIds,
    tiktokPixelIds,
    metaPixelNames,
    tiktokPixelNames,
  };
  const secrets: TrackingSecrets = { metaCapiTokens, metaTestEventCode };
  const now = new Date().toISOString();

  const { error } = await supabase.from("site_settings").upsert([
    { key: TRACKING_SETTINGS_KEY, value: settings, updated_at: now },
    { key: TRACKING_SECRETS_KEY, value: secrets, updated_at: now },
  ]);

  if (error) {
    console.error("Tracking settings save failed:", error.message);
    return { status: "error", message: `Could not save: ${error.message}` };
  }

  revalidatePath("/admin/tracking");
  return {
    status: "saved",
    message: "Saved. Your live website will use these within about a minute.",
  };
}
