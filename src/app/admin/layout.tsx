import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-taupe/30 bg-espresso">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 sm:gap-6">
            <Link href="/admin" className="flex items-center gap-2 text-cream">
              <LogoMark variant="light" className="h-7 w-7" />
              <span className="hidden text-sm font-bold tracking-wide sm:inline">CRIFT ADMIN</span>
            </Link>
            <nav aria-label="Admin" className="flex gap-3 text-sm sm:gap-4">
              <Link href="/admin" className="text-cream/75 hover:text-mustard">
                Dashboard
              </Link>
              <Link href="/admin/leads" className="text-cream/75 hover:text-mustard">
                Leads
              </Link>
              <Link href="/admin/tracking" className="text-cream/75 hover:text-mustard">
                Tracking
              </Link>
            </nav>
          </div>
          <form action="/admin/signout" method="post">
            <button
              type="submit"
              className="rounded-md border border-cream/30 px-3 py-1.5 text-xs font-semibold text-cream/80 hover:bg-cream/10"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
}
