import "server-only";

import { createHash } from "node:crypto";
import type { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  TRACKING_SECRETS_KEY,
  TRACKING_SETTINGS_KEY,
  parseTrackingSecrets,
  parseTrackingSettings,
} from "@/lib/tracking";

/**
 * Meta Conversions API (server-side events).
 *
 * The browser Pixel misses conversions when ad blockers, iOS privacy
 * features or slow connections stop it. For every saved lead we also send
 * a "Lead" event from the server to each Meta Pixel that has an access
 * token saved in /admin/tracking. Both sides use the same event_id, so
 * Meta counts the lead once (deduplication).
 *
 * Personal data (email, phone, name) is normalised and SHA-256 hashed
 * here, as Meta requires — it never leaves the server in readable form.
 */

const GRAPH_API_VERSION = "v26.0";
const REQUEST_TIMEOUT_MS = 5000;

type AdminClient = NonNullable<ReturnType<typeof createSupabaseAdminClient>>;

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function hashIfPresent(value: string | null | undefined): string[] | undefined {
  const v = value?.trim().toLowerCase();
  return v ? [sha256(v)] : undefined;
}

/** Digits only, with Nigeria's country code when a local number is given. */
export function normalisePhone(phone: string | null | undefined): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0") && digits.length === 11) digits = `234${digits.slice(1)}`;
  return digits.length >= 8 ? digits : null;
}

function splitName(name: string): { first?: string; last?: string } {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return {};
  return {
    first: parts[0],
    last: parts.length > 1 ? parts[parts.length - 1] : undefined,
  };
}

/** _fbc cookie value, or one rebuilt from a stored fbclid (Meta's format). */
function buildFbc(
  fbcCookie: string | undefined,
  fbclid: string | null | undefined,
  firstSeenAt: string | null | undefined
): string | undefined {
  if (fbcCookie) return fbcCookie;
  if (!fbclid) return undefined;
  const ts = firstSeenAt ? Date.parse(firstSeenAt) : NaN;
  return `fb.1.${Number.isFinite(ts) ? ts : Date.now()}.${fbclid}`;
}

export interface MetaLeadEventInput {
  eventId: string;
  leadId: string;
  name: string;
  email: string;
  phone?: string | null;
  industry?: string | null;
  solutions?: string[];
  budget?: string | null;
  eventSourceUrl?: string | null;
  clientIp?: string | null;
  userAgent?: string | null;
  fbpCookie?: string;
  fbcCookie?: string;
  fbclid?: string | null;
  firstSeenAt?: string | null;
}

/**
 * Sends the Lead event to every Pixel with a saved access token. Never
 * throws: failures are logged and the lead itself is unaffected.
 */
export async function sendMetaLeadEvent(
  supabase: AdminClient,
  input: MetaLeadEventInput
): Promise<void> {
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("key, value")
      .in("key", [TRACKING_SETTINGS_KEY, TRACKING_SECRETS_KEY]);
    if (error) {
      console.error("Meta CAPI: could not read settings:", error.message);
      return;
    }
    const settings = parseTrackingSettings(
      data?.find((row) => row.key === TRACKING_SETTINGS_KEY)?.value
    );
    const secrets = parseTrackingSecrets(
      data?.find((row) => row.key === TRACKING_SECRETS_KEY)?.value
    );

    const targets = settings.metaPixelIds
      .map((pixelId) => ({ pixelId, token: secrets.metaCapiTokens[pixelId] }))
      .filter((t): t is { pixelId: string; token: string } => Boolean(t.token));
    if (targets.length === 0) return;

    const { first, last } = splitName(input.name);
    const phone = normalisePhone(input.phone);

    const event = {
      event_name: "Lead",
      event_time: Math.floor(Date.now() / 1000),
      event_id: input.eventId,
      action_source: "website",
      event_source_url: input.eventSourceUrl ?? undefined,
      user_data: {
        em: hashIfPresent(input.email),
        ph: phone ? [sha256(phone)] : undefined,
        fn: hashIfPresent(first),
        ln: hashIfPresent(last),
        country: [sha256("ng")],
        external_id: [sha256(input.leadId)],
        client_ip_address: input.clientIp ?? undefined,
        client_user_agent: input.userAgent ?? undefined,
        fbp: input.fbpCookie,
        fbc: buildFbc(input.fbcCookie, input.fbclid, input.firstSeenAt),
      },
      custom_data: {
        content_category: input.industry ?? undefined,
        content_name: input.solutions?.length ? input.solutions.join(",") : undefined,
        lead_budget: input.budget ?? undefined,
      },
    };

    await Promise.all(
      targets.map(async ({ pixelId, token }) => {
        const body: Record<string, unknown> = { data: [event] };
        if (secrets.metaTestEventCode) body.test_event_code = secrets.metaTestEventCode;
        try {
          const res = await fetch(
            `https://graph.facebook.com/${GRAPH_API_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(body),
              signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
            }
          );
          if (!res.ok) {
            const detail = await res.text().catch(() => "");
            console.error(`Meta CAPI: pixel ${pixelId} rejected the event (${res.status}): ${detail.slice(0, 300)}`);
          }
        } catch (err) {
          console.error(`Meta CAPI: pixel ${pixelId} request failed:`, err instanceof Error ? err.message : err);
        }
      })
    );
  } catch (err) {
    console.error("Meta CAPI: unexpected error:", err instanceof Error ? err.message : err);
  }
}
