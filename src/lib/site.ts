/**
 * Central site configuration.
 * All environment-dependent values are read here so nothing is hard-coded
 * across the app. See .env.example for the full list.
 */

export const siteConfig = {
  name: "Crift Solutions",
  tagline: "Business Systems. Real Progress.",
  description:
    "Crift Solutions builds custom business systems for Nigerian businesses — inventory, staff management, invoicing, customer portals and complete business management platforms built around how your business actually works.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://crift.ng",
  locale: "en_NG",
} as const;

/** WhatsApp number in international format without "+", e.g. 2348012345678 */
export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

/** Display phone number, e.g. +234 801 234 5678 */
export const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "";

export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@crift.ng";

export function whatsappLink(message?: string): string {
  if (!whatsappNumber) return "/contact";
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function phoneLink(): string {
  if (!phoneNumber) return "/contact";
  return `tel:${phoneNumber.replace(/[^+\d]/g, "")}`;
}

export function absoluteUrl(path: string): string {
  return `${siteConfig.url.replace(/\/$/, "")}${path}`;
}

export const analyticsConfig = {
  gaId: process.env.NEXT_PUBLIC_GA_ID,
  gtmId: process.env.NEXT_PUBLIC_GTM_ID,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  googleAdsConversionId: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID,
} as const;
