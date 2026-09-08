"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { leadStatuses } from "@/lib/leads";

/**
 * Server actions for the lead detail page. Auth is enforced twice: the
 * middleware gates /admin, and Supabase RLS only allows updates from
 * authenticated sessions.
 */
export async function updateLead(formData: FormData): Promise<void> {
  const leadId = String(formData.get("lead_id") ?? "");
  const status = String(formData.get("status") ?? "");
  const notes = String(formData.get("notes") ?? "");

  if (!leadId || !(leadStatuses as readonly string[]).includes(status)) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const { error } = await supabase
    .from("leads")
    .update({ status, notes: notes || null })
    .eq("id", leadId);

  if (error) {
    console.error("Lead update failed:", error.message);
  }

  revalidatePath(`/admin/leads/${leadId}`);
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}
