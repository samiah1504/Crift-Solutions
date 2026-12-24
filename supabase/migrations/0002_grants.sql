-- ============================================================
-- Table privileges for the Supabase API roles.
--
-- Newer Supabase projects no longer grant table access to the
-- anon / authenticated roles automatically, so without these the
-- admin dashboard fails with "permission denied for table leads".
-- Row Level Security (0001_init.sql) still decides which rows each
-- role may see; these grants only allow the role to reach the table.
-- Safe to run more than once.
-- ============================================================

grant usage on schema public to anon, authenticated, service_role;

-- Public reference data (read-only).
grant select on public.industries, public.solutions to anon, authenticated;

-- Admin staff (any signed-in user).
grant select, update on public.leads to authenticated;
grant select, update on public.consultation_requests to authenticated;
grant select on public.lead_solution_interests to authenticated;
grant select on public.newsletter_subscribers to authenticated;
grant select, insert, update, delete on public.site_settings to authenticated;

-- Server-side code (lead capture API) uses the service role.
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;
