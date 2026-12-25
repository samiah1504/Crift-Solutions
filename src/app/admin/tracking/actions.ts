"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  MAX_META_PIXELS,
  MAX_TIKTOK_PIXELS,
  TRACKING_SETTINGS_KEY,
  cleanGaId,
  cleanMetaPixelId,
  cleanTikTokPixelId,
  type TrackingSettings,
} from "@/lib/tracking";

export interface SaveTrackingState {
  status: "idle" | "saved" | "error";
  message?: string;
  /** Field name → error message, for inputs that failed validation. */
  errors?: Record<string, string>;
}

function readList(
  formData: FormData,
  prefix: string,
  max: number,
  clean: (v: unknown) => string | null,
  label: string,
  errors: Record<string, string>
): string[] {
  const ids: string[] = [];
  for (let i = 0; i < max; i++) {
    const field = `${prefix}_${i}`;
    const raw = String(formData.get(field) ?? "").trim();
    if (!raw) continue;
    const id = clean(raw);
    if (id) ids.push(id);
    else errors[field] = `This doesn't look like a valid ${label}.`;
  }
  return [...new Set(ids)];
}

/**
 * Saves the tracking IDs. Auth is enforced by the /admin proxy, an explicit
 * user check here, and RLS on site_settings (authenticated only).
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

  const errors: Record<string, string> = {};

  const rawGa = String(formData.get("ga_id") ?? "").trim();
  const gaId = rawGa ? cleanGaId(rawGa) : null;
  if (rawGa && !gaId) {
    errors.ga_id = "Google Analytics IDs start with G- (e.g. G-AB12CD34EF).";
  }

  const settings: TrackingSettings = {
    gaId,
    metaPixelIds: readList(formData, "meta", MAX_META_PIXELS, cleanMetaPixelId, "Meta Pixel ID (numbers only)", errors),
    tiktokPixelIds: readList(formData, "tiktok", MAX_TIKTOK_PIXELS, cleanTikTokPixelId, "TikTok Pixel ID", errors),
  };

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Nothing was saved. Please fix the highlighted fields.", errors };
  }

  const { error } = await supabase
    .from("site_settings")
    .upsert({ key: TRACKING_SETTINGS_KEY, value: settings, updated_at: new Date().toISOString() });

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
