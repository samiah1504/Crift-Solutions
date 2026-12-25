import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { analyticsConfig } from "@/lib/site";
import {
  MAX_META_PIXELS,
  TRACKING_SETTINGS_KEY,
  cleanGaId,
  cleanMetaPixelId,
  emptyTrackingSettings,
  parseTrackingSettings,
} from "@/lib/tracking";

export const dynamic = "force-dynamic";

/**
 * Public tracking configuration for the browser. Pixel/measurement IDs are
 * public by nature (they appear in every page's source), so nothing here is
 * secret. IDs saved in the admin area take priority; env vars still work as
 * a fallback. Cached at the edge for a minute so admin changes go live
 * quickly without hitting the database on every page view.
 */
export async function GET() {
  let saved = emptyTrackingSettings;

  const supabase = createSupabaseAdminClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", TRACKING_SETTINGS_KEY)
      .maybeSingle();
    if (error) {
      console.error("Tracking settings read failed:", error.message);
    } else if (data) {
      saved = parseTrackingSettings(data.value);
    }
  }

  const envMetaPixel = cleanMetaPixelId(analyticsConfig.metaPixelId);
  const metaPixelIds = saved.metaPixelIds.length
    ? saved.metaPixelIds
    : envMetaPixel
      ? [envMetaPixel]
      : [];

  return NextResponse.json(
    {
      gaId: saved.gaId ?? cleanGaId(analyticsConfig.gaId),
      metaPixelIds: metaPixelIds.slice(0, MAX_META_PIXELS),
      tiktokPixelIds: saved.tiktokPixelIds,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
