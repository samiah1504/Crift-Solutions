import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { leadStatuses, type LeadRecord } from "@/lib/leads";
import { formatDate } from "@/lib/utils";
import { updateLead } from "../actions";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-espresso/50">{label}</dt>
      <dd className="mt-0.5 text-sm text-espresso/85">{value ?? "—"}</dd>
    </div>
  );
}

export default async function AdminLeadDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-800" role="alert">
        Could not load this lead: {error.message}
      </p>
    );
  }
  if (!data) notFound();

  const lead = data as LeadRecord;
  const industry = lead.industry ? getIndustry(lead.industry) : undefined;

  return (
    <div>
      <Link
        href="/admin/leads"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-dustyblue-dark hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All leads
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-espresso">{lead.name}</h1>
          <p className="text-sm text-espresso/60">
            {lead.company_name ?? "No company name"} · received {formatDate(lead.created_at)}
          </p>
        </div>
        <span className="rounded-full bg-dustyblue/15 px-3 py-1.5 text-xs font-bold uppercase text-dustyblue-dark">
          {lead.status}
        </span>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <section className="rounded-xl border border-taupe/30 bg-white/80 p-5">
            <h2 className="font-serif text-lg font-bold text-espresso">Contact & business</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Email" value={<a className="text-dustyblue-dark underline" href={`mailto:${lead.email}`}>{lead.email}</a>} />
              <Field label="Phone" value={lead.phone ? <a className="text-dustyblue-dark underline" href={`tel:${lead.phone}`}>{lead.phone}</a> : null} />
              <Field label="Industry" value={industry?.name ?? lead.industry} />
              <Field label="Company size" value={lead.company_size} />
              <Field label="Current tools" value={lead.current_tools} />
              <Field label="Budget range" value={lead.budget_range} />
            </dl>
          </section>

          <section className="rounded-xl border border-taupe/30 bg-white/80 p-5">
            <h2 className="font-serif text-lg font-bold text-espresso">What they told us</h2>
            <dl className="mt-4 space-y-4">
              <Field label="Problems" value={<span className="whitespace-pre-wrap">{lead.problems}</span>} />
              <Field
                label="Systems they suspect they need"
                value={
                  lead.interested_solutions.length > 0 ? (
                    <span className="flex flex-wrap gap-1.5">
                      {lead.interested_solutions.map((slug) => (
                        <span key={slug} className="rounded-full bg-mustard/20 px-2.5 py-1 text-xs font-semibold text-mustard-dark">
                          {getSolution(slug)?.name ?? slug}
                        </span>
                      ))}
                    </span>
                  ) : null
                }
              />
              <Field label="Additional message" value={lead.message ? <span className="whitespace-pre-wrap">{lead.message}</span> : null} />
            </dl>
          </section>

          <section className="rounded-xl border border-taupe/30 bg-white/80 p-5">
            <h2 className="font-serif text-lg font-bold text-espresso">Attribution</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Source" value={lead.source} />
              <Field label="Medium" value={lead.medium} />
              <Field label="Campaign" value={lead.campaign} />
              <Field label="Landing page" value={lead.landing_page} />
              <Field label="Referrer" value={lead.referrer} />
            </dl>
          </section>
        </div>

        <aside>
          <form
            action={updateLead}
            className="sticky top-6 rounded-xl border border-taupe/30 bg-white/80 p-5"
          >
            <h2 className="font-serif text-lg font-bold text-espresso">Manage lead</h2>
            <input type="hidden" name="lead_id" value={lead.id} />
            <div className="mt-4">
              <label htmlFor="lead-status" className="mb-1.5 block text-sm font-semibold text-espresso">
                Status
              </label>
              <select
                id="lead-status"
                name="status"
                defaultValue={lead.status}
                className="w-full rounded-lg border border-taupe/50 px-3 py-2.5 text-sm"
              >
                {leadStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div className="mt-4">
              <label htmlFor="lead-notes" className="mb-1.5 block text-sm font-semibold text-espresso">
                Internal notes
              </label>
              <textarea
                id="lead-notes"
                name="notes"
                rows={6}
                defaultValue={lead.notes ?? ""}
                placeholder="Calls made, requirements discussed, next steps…"
                className="w-full rounded-lg border border-taupe/50 px-3 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="mt-4 w-full rounded-lg bg-espresso px-4 py-2.5 text-sm font-semibold text-cream hover:bg-espresso-light"
            >
              Save changes
            </button>
            <p className="mt-3 text-xs text-espresso/50">
              Last updated {formatDate(lead.updated_at)}
            </p>
          </form>
        </aside>
      </div>
    </div>
  );
}
