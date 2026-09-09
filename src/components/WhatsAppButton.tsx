"use client";

import { MessageCircle } from "lucide-react";
import { whatsappLink, whatsappNumber } from "@/lib/site";
import { trackClickWhatsApp } from "@/lib/analytics";

/**
 * Floating WhatsApp button, shown site-wide on mobile-heavy Nigerian
 * traffic. Renders nothing when NEXT_PUBLIC_WHATSAPP_NUMBER is not set.
 */
export function WhatsAppFloatingButton() {
  if (!whatsappNumber) return null;
  return (
    <a
      href={whatsappLink("Hello Crift, I'd like to talk about a system for my business.")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClickWhatsApp("floating_button")}
      aria-label="Chat with Crift Solutions on WhatsApp"
      className="fixed bottom-18 right-4 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] p-3.5 text-white shadow-card-hover transition-transform hover:scale-105 md:bottom-5 md:right-5"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}

/** Inline WhatsApp CTA used inside sections and CTAs. */
export function WhatsAppInlineButton({
  message,
  location,
  label = "Chat on WhatsApp",
  className,
}: {
  message: string;
  location: string;
  label?: string;
  className?: string;
}) {
  if (!whatsappNumber) return null;
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClickWhatsApp(location)}
      className={
        className ??
        "inline-flex items-center justify-center gap-2 rounded-lg border border-espresso/20 px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:border-espresso/40 hover:bg-white/50"
      }
    >
      <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
      {label}
    </a>
  );
}
