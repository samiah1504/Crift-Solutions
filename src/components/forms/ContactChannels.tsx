"use client";

import { CalendarClock, Mail, MessageCircle, Phone } from "lucide-react";
import { contactEmail, phoneLink, phoneNumber, whatsappLink, whatsappNumber } from "@/lib/site";
import {
  trackClickConsultation,
  trackClickPhone,
  trackClickWhatsApp,
  trackConsultationStarted,
} from "@/lib/analytics";

/** Alternative contact channels beside the lead form. */
export function ContactChannels() {
  return (
    <aside className="space-y-4 lg:pt-2">
      <h2 className="font-serif text-lg font-bold text-espresso">
        Prefer to talk directly?
      </h2>

      {whatsappNumber && (
        <a
          href={whatsappLink("Hello Crift, I'd like to talk about a system for my business.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackClickWhatsApp("contact_page")}
          className="flex items-start gap-3 rounded-xl border border-taupe/30 bg-white/80 p-4 shadow-card transition-colors hover:border-[#25D366]/60"
        >
          <MessageCircle className="mt-0.5 h-5 w-5 text-[#25D366]" aria-hidden="true" />
          <span>
            <span className="block font-semibold text-espresso">WhatsApp</span>
            <span className="text-sm text-espresso/65">
              Fastest response — describe your business in a voice note if you like.
            </span>
          </span>
        </a>
      )}

      {phoneNumber && (
        <a
          href={phoneLink()}
          onClick={() => trackClickPhone("contact_page")}
          className="flex items-start gap-3 rounded-xl border border-taupe/30 bg-white/80 p-4 shadow-card transition-colors hover:border-dustyblue/60"
        >
          <Phone className="mt-0.5 h-5 w-5 text-dustyblue-dark" aria-hidden="true" />
          <span>
            <span className="block font-semibold text-espresso">Call us</span>
            <span className="text-sm text-espresso/65">{phoneNumber}</span>
          </span>
        </a>
      )}

      <a
        href={`mailto:${contactEmail}`}
        className="flex items-start gap-3 rounded-xl border border-taupe/30 bg-white/80 p-4 shadow-card transition-colors hover:border-dustyblue/60"
      >
        <Mail className="mt-0.5 h-5 w-5 text-dustyblue-dark" aria-hidden="true" />
        <span>
          <span className="block font-semibold text-espresso">Email</span>
          <span className="text-sm text-espresso/65">{contactEmail}</span>
        </span>
      </a>

      <div
        className="flex items-start gap-3 rounded-xl border border-taupe/30 bg-espresso p-4 shadow-card"
        onClick={() => {
          trackClickConsultation("contact_page");
          trackConsultationStarted("contact_page");
        }}
      >
        <CalendarClock className="mt-0.5 h-5 w-5 text-mustard" aria-hidden="true" />
        <span>
          <span className="block font-semibold text-cream">Book a consultation</span>
          <span className="text-sm text-cream/65">
            Submit the form and mention your preferred day and time — we&apos;ll
            confirm a call.
          </span>
        </span>
      </div>
    </aside>
  );
}
