import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getIndustry, industries } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { leadStatuses, type LeadRecord } from "@/lib/leads";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{
    status?: string;
    industry?: string;
    q?: string;
    from?: string;
    to?: string;
  }>;
}

export default async function AdminLeadsPage({ searchParams }: Props) {
  const params = await searchParams;
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  let query = supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (params.status && (leadStatuses as readonly string[]).includes(params.status)) {
    query = query.eq("status", params.status);
  }
  if (params.industry) {
    query = query.eq("industry", params.industry);
  }
  if (params.from) {
    query = query.gte("created_at", params.from);
  }
  if (params.to) {
    query = query.lte("created_at", `${params.to}T23:59:59`);
  }
  if (params.q) {
    const escaped = params.q.replace(/[%_,]/g, " ").trim();
    if (escaped) {
      query = query.or(
        `name.ilike.%${escaped}%,company_name.ilike.%${escaped}%,email.ilike.%${escaped}%,phone.ilike.%${escaped}%`
      );
    }
  }

  const { data, error } = await query;
  const leads = (data ?? []) as LeadRecord[];

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-espresso">Leads</h1>

      {/* Filters */}
      <form method="get" className="mt-5 grid gap-3 rounded-xl border border-taupe/30 bg-white/80 p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <label htmlFor="filter-q" className="mb-1 block text-xs font-semibold text-espresso/60">Search</label>
          <input
            id="filter-q"
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Name, company, email…"
            className="w-full rounded-lg border border-taupe/50 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="filter-status" className="mb-1 block text-xs font-semibold text-espresso/60">Status</label>
          <select id="filter-status" name="status" defaultValue={params.status ?? ""} className="w-full rounded-lg border border-taupe/50 px-3 py-2 text-sm">
            <option value="">All</option>
            {leadStatuses.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-industry" className="mb-1 block text-xs font-semibold text-espresso/60">Industry</label>
          <select id="filter-industry" name="industry" defaultValue={params.industry ?? ""} className="w-full rounded-lg border border-taupe/50 px-3 py-2 text-sm">
            <option value="">All</option>
            {industries.map((industry) => (
              <option key={industry.slug} value={industry.slug}>{industry.shortName}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-from" className="mb-1 block text-xs font-semibold text-espresso/60">From</label>
          <input id="filter-from" type="date" name="from" defaultValue={params.from ?? ""} className="w-full rounded-lg border border-taupe/50 px-3 py-2 text-sm" />
        </div>
        <div>
          <label htmlFor="filter-to" className="mb-1 block text-xs font-semibold text-espresso/60">To</label>
          <input id="filter-to" type="date" name="to" defaultValue={params.to ?? ""} className="w-full rounded-lg border border-taupe/50 px-3 py-2 text-sm" />
        </div>
        <div className="flex items-end gap-2">
          <button type="submit" className="rounded-lg bg-espresso px-4 py-2 text-sm font-semibold text-cream hover:bg-espresso-light">
            Filter
          </button>
          <Link href="/admin/leads" className="rounded-lg border border-taupe/50 px-4 py-2 text-sm font-semibold text-espresso/70 hover:bg-cream-dark">
            Reset
          </Link>
        </div>
      </form>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-4 text-sm font-medium text-red-800" role="alert">
          Could not load leads: {error.message}
        </p>
      )}

      {/* Table */}
      <div className="mt-5 overflow-x-auto rounded-xl border border-taupe/30 bg-white/80">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="border-b border-taupe/25 text-xs uppercase tracking-wide text-espresso/55">
              <th scope="col" className="px-4 py-3">Name</th>
              <th scope="col" className="px-4 py-3">Company</th>
              <th scope="col" className="px-4 py-3">Industry</th>
              <th scope="col" className="px-4 py-3">Systems</th>
              <th scope="col" className="px-4 py-3">Budget</th>
              <th scope="col" className="px-4 py-3">Source</th>
              <th scope="col" className="px-4 py-3">Status</th>
              <th scope="col" className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-taupe/15">
            {leads.length === 0 && !error && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-espresso/50">
                  No leads match these filters.
                </td>
              </tr>
            )}
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-cream/70">
                <td className="px-4 py-3 font-semibold text-espresso">
                  <Link href={`/admin/leads/${lead.id}`} className="hover:underline">
                    {lead.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-espresso/75">{lead.company_name ?? "—"}</td>
                <td className="px-4 py-3 text-espresso/75">
                  {lead.industry ? (getIndustry(lead.industry)?.shortName ?? lead.industry) : "—"}
                </td>
                <td className="max-w-52 px-4 py-3 text-espresso/75">
                  {lead.interested_solutions.length > 0
                    ? lead.interested_solutions
                        .map((slug) => getSolution(slug)?.name ?? slug)
                        .slice(0, 2)
                        .join(", ") +
                      (lead.interested_solutions.length > 2
                        ? ` +${lead.interested_solutions.length - 2}`
                        : "")
                    : "—"}
                </td>
                <td className="px-4 py-3 text-espresso/75">{lead.budget_range ?? "—"}</td>
                <td className="px-4 py-3 text-espresso/75">
                  {lead.source ?? "—"}
                  {lead.medium ? ` / ${lead.medium}` : ""}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-dustyblue/15 px-2.5 py-1 text-xs font-semibold uppercase text-dustyblue-dark">
                    {lead.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-espresso/60">{formatDate(lead.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
