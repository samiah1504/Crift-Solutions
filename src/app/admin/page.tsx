import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getIndustry } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { formatDate } from "@/lib/utils";
import type { LeadRecord } from "@/lib/leads";

export const dynamic = "force-dynamic";

function countBy<T>(items: T[], key: (item: T) => string | null | undefined) {
  const counts = new Map<string, number>();
  for (const item of items) {
    const k = key(item);
    if (!k) continue;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

function StatCard({ label, value, accent }: { label: string; value: string | number; accent?: boolean }) {
  return (
    <div className={`rounded-xl border p-5 ${accent ? "border-mustard bg-espresso" : "border-taupe/30 bg-white/80"}`}>
      <p className={`text-xs font-semibold uppercase tracking-wide ${accent ? "text-taupe" : "text-espresso/55"}`}>
        {label}
      </p>
      <p className={`mt-1 text-2xl font-bold ${accent ? "text-mustard" : "text-espresso"}`}>{value}</p>
    </div>
  );
}

function RankList({ title, entries, labeler }: { title: string; entries: [string, number][]; labeler?: (key: string) => string }) {
  return (
    <div className="rounded-xl border border-taupe/30 bg-white/80 p-5">
      <h2 className="font-serif text-lg font-bold text-espresso">{title}</h2>
      {entries.length === 0 ? (
        <p className="mt-3 text-sm text-espresso/50">No data yet.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {entries.slice(0, 6).map(([key, count]) => (
            <li key={key} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-espresso/80">{labeler ? labeler(key) : key}</span>
              <span className="rounded-full bg-dustyblue/15 px-2.5 py-0.5 font-semibold text-dustyblue-dark">
                {count}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function AdminDashboardPage() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1000);

  if (error) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-800" role="alert">
        Could not load leads: {error.message}
      </p>
    );
  }

  const leads = (data ?? []) as LeadRecord[];
  const newLeads = leads.filter((l) => l.status === "new");
  const qualified = leads.filter((l) => l.status === "qualified");
  const won = leads.filter((l) => l.status === "won");

  const byIndustry = countBy(leads, (l) => l.industry);
  const bySource = countBy(leads, (l) => l.source);
  const byBudget = countBy(leads, (l) => l.budget_range);
  const bySolution = countBy(
    leads.flatMap((l) => l.interested_solutions.map((s) => ({ s }))),
    (x) => x.s
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-serif text-2xl font-bold text-espresso">Lead intelligence</h1>
        <Link href="/admin/leads" className="text-sm font-semibold text-dustyblue-dark hover:underline">
          View all leads →
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total leads" value={leads.length} accent />
        <StatCard label="New" value={newLeads.length} />
        <StatCard label="Qualified" value={qualified.length} />
        <StatCard label="Won" value={won.length} />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <RankList
          title="Leads by industry"
          entries={byIndustry}
          labeler={(slug) => getIndustry(slug)?.name ?? slug}
        />
        <RankList
          title="Most requested systems"
          entries={bySolution}
          labeler={(slug) => getSolution(slug)?.name ?? slug}
        />
        <RankList title="Leads by source" entries={bySource} />
        <RankList title="Budget ranges" entries={byBudget} />
      </div>

      <div className="mt-8 rounded-xl border border-taupe/30 bg-white/80">
        <h2 className="border-b border-taupe/25 px-5 py-4 font-serif text-lg font-bold text-espresso">
          Recent enquiries
        </h2>
        {leads.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-espresso/50">
            No leads yet. When enquiries arrive through the website, they show up here.
          </p>
        ) : (
          <ul className="divide-y divide-taupe/20">
            {leads.slice(0, 8).map((lead) => (
              <li key={lead.id}>
                <Link
                  href={`/admin/leads/${lead.id}`}
                  className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 hover:bg-cream/70"
                >
                  <span>
                    <span className="font-semibold text-espresso">{lead.name}</span>
                    {lead.company_name && (
                      <span className="text-espresso/60"> — {lead.company_name}</span>
                    )}
                    <span className="ml-2 text-xs text-espresso/50">
                      {lead.industry ? (getIndustry(lead.industry)?.shortName ?? lead.industry) : "No industry"}
                    </span>
                  </span>
                  <span className="flex items-center gap-3 text-xs">
                    <span className="rounded-full bg-dustyblue/15 px-2.5 py-1 font-semibold uppercase text-dustyblue-dark">
                      {lead.status}
                    </span>
                    <span className="text-espresso/50">{formatDate(lead.created_at)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
