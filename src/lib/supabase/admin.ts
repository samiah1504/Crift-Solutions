import "server-only";

import { createClient } from "@supabase/supabase-js";

/**
 * Service-role Supabase client. SERVER ONLY — importing this module from
 * client code fails at build time via the "server-only" package guard.
 * Used exclusively by API routes for privileged writes (lead capture).
 */
export function createSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) return null;

  return createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
