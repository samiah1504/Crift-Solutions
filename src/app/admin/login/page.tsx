"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Admin sign-in is not configured on this deployment.");
      return;
    }
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (signInError) {
      setError("Invalid email or password.");
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="mx-auto mt-16 max-w-sm">
      <div className="rounded-xl border border-taupe/30 bg-white/80 p-8 shadow-card">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-espresso text-mustard">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-serif text-xl font-bold text-espresso">Admin sign in</h1>
            <p className="text-xs text-espresso/55">Crift Solutions internal area</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-semibold text-espresso">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-taupe/50 bg-white px-4 py-2.5 text-espresso focus:border-dustyblue focus:outline-none focus:ring-2 focus:ring-dustyblue/30"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold text-espresso">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-taupe/50 bg-white px-4 py-2.5 text-espresso focus:border-dustyblue focus:outline-none focus:ring-2 focus:ring-dustyblue/30"
            />
          </div>
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-espresso px-4 py-3 text-sm font-semibold text-cream hover:bg-espresso-light disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            Sign in
          </button>
        </form>
        <p className="mt-4 text-xs leading-relaxed text-espresso/50">
          Accounts are created by the site owner in the Supabase dashboard
          (Authentication → Users). There is no public sign-up.
        </p>
      </div>
    </div>
  );
}
