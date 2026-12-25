import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  TRACKING_SETTINGS_KEY,
  emptyTrackingSettings,
  parseTrackingSettings,
} from "@/lib/tracking";
import { formatDate } from "@/lib/utils";
import { TrackingForm } from "./TrackingForm";

export const dynamic = "force-dynamic";

export default async function AdminTrackingPage() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data, error } = await supabase
    .from("site_settings")
    .select("value, updated_at")
    .eq("key", TRACKING_SETTINGS_KEY)
    .maybeSingle();

  const settings = data ? parseTrackingSettings(data.value) : emptyTrackingSettings;

  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-2xl font-bold text-espresso">Tracking</h1>
      <p className="mt-1 text-sm text-espresso/60">
        Add your Google Analytics, Meta and TikTok IDs. Changes go live on the
        website within about a minute, with no redeploy needed. Leave a box
        empty to switch that tracker off.
      </p>
      {data?.updated_at && (
        <p className="mt-1 text-xs text-espresso/45">Last saved {formatDate(data.updated_at)}</p>
      )}

      {error ? (
        <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm font-medium text-red-800" role="alert">
          Could not load tracking settings: {error.message}
        </p>
      ) : (
        <TrackingForm settings={settings} />
      )}
    </div>
  );
}
