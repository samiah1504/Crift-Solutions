"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Sticky bottom CTA bar, mobile only. Hidden on the contact page (the
 * form is already there) and sized to leave room for the floating
 * WhatsApp button on the right.
 */
export function StickyMobileCTA() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-taupe/30 bg-cream/95 p-3 pr-20 backdrop-blur-sm md:hidden">
      <Link
        href="/contact"
        className="block rounded-lg bg-espresso px-4 py-3 text-center text-sm font-bold text-cream active:bg-espresso-light"
      >
        Tell Us What You Need
      </Link>
    </div>
  );
}
