import { NextRequest, NextResponse, after } from "next/server";
import { leadSchema } from "@/lib/leads";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { deriveSourceMedium, emptyAttribution } from "@/lib/attribution";
import { sendMetaLeadEvent } from "@/lib/meta-capi";

export const runtime = "nodejs";

/**
 * Best-effort in-memory rate limit (per serverless instance). Combined
 * with the honeypot field this stops casual abuse; put a WAF/Turnstile in
 * front if the form ever attracts serious bot traffic.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // bound memory
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const interestedSolutions = data.interested_solutions ?? [];

  // Quick-select problem areas and free text combine into one readable
  // problems record for the admin lead view.
  const problemText = [
    data.problem_areas?.length
      ? `Problem areas: ${data.problem_areas.join(", ")}`
      : null,
    data.problems?.trim() || null,
  ]
    .filter(Boolean)
    .join("\n\n");

  // Honeypot filled → pretend success, store nothing.
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    // Environment not configured — fail loudly for the operator, kindly
    // for the visitor. Never expose configuration details.
    console.error("Lead capture failed: Supabase env vars are not configured.");
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't save your enquiry right now. Please reach us on WhatsApp or email instead.",
      },
      { status: 503 }
    );
  }

  const attribution = { ...emptyAttribution(), ...(data.attribution ?? {}) };
  const { source, medium } = deriveSourceMedium(attribution);

  const { data: lead, error } = await supabase
    .from("leads")
    .insert({
      name: data.name,
      company_name: data.company_name || null,
      email: data.email,
      phone: data.phone || null,
      industry: data.industry || null,
      company_size: data.company_size || null,
      current_tools: data.current_tools || null,
      problems: problemText || null,
      interested_solutions: interestedSolutions,
      budget_range: data.budget_range || null,
      message: data.message || null,
      source,
      medium,
      campaign: attribution.utm_campaign,
      utm_term: attribution.utm_term,
      utm_content: attribution.utm_content,
      gclid: attribution.gclid,
      fbclid: attribution.fbclid,
      landing_page: attribution.landing_page,
      referrer: attribution.referrer,
      status: "new",
    })
    .select("id")
    .single();

  if (error) {
    console.error("Lead insert failed:", error.message);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't save your enquiry right now. Please try again, or reach us on WhatsApp.",
      },
      { status: 500 }
    );
  }

  // Normalised interest rows (best-effort; the lead itself is already saved).
  if (interestedSolutions.length > 0) {
    const { error: interestsError } = await supabase
      .from("lead_solution_interests")
      .insert(
        interestedSolutions.map((slug) => ({
          lead_id: lead.id,
          solution_slug: slug,
        }))
      );
    if (interestsError) {
      console.error("Lead interests insert failed:", interestsError.message);
    }
  }

  // Meta Conversions API: sent after the response so the visitor never
  // waits on Meta. Only runs for pixels with a token saved in the admin.
  if (data.event_id) {
    const eventId = data.event_id;
    after(() =>
      sendMetaLeadEvent(supabase, {
        eventId,
        leadId: lead.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        industry: data.industry,
        solutions: interestedSolutions,
        budget: data.budget_range,
        eventSourceUrl: request.headers.get("referer"),
        clientIp: ip === "unknown" ? null : ip,
        userAgent: request.headers.get("user-agent"),
        fbpCookie: request.cookies.get("_fbp")?.value,
        fbcCookie: request.cookies.get("_fbc")?.value,
        fbclid: attribution.fbclid,
        firstSeenAt: attribution.first_seen_at,
      })
    );
  }

  return NextResponse.json({ ok: true });
}
