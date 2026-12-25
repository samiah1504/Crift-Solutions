"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { analyticsConfig } from "@/lib/site";
import { captureAttribution } from "@/lib/attribution";
import { trackPageView } from "@/lib/analytics";
import {
  emptyTrackingSettings,
  parseTrackingSettings,
  type TrackingSettings,
} from "@/lib/tracking";

const CONSENT_KEY = "crift_analytics_consent";
const requireConsent = process.env.NEXT_PUBLIC_REQUIRE_CONSENT === "true";

type Consent = "granted" | "denied" | "pending";

function readConsent(): Consent {
  if (!requireConsent) return "granted";
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (stored === "granted" || stored === "denied") return stored;
  } catch {
    // storage unavailable — treat as pending
  }
  return "pending";
}

/**
 * Consent as an external store: the value lives in localStorage, so
 * useSyncExternalStore keeps React in sync without effect-driven state.
 */
const consentListeners = new Set<() => void>();
function subscribeConsent(listener: () => void) {
  consentListeners.add(listener);
  return () => {
    consentListeners.delete(listener);
  };
}
function writeConsent(value: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // best-effort
  }
  consentListeners.forEach((listener) => listener());
}
function serverConsentSnapshot(): Consent {
  return requireConsent ? "pending" : "granted";
}

/**
 * Tracking IDs come from /api/tracking (managed in /admin/tracking, with
 * env vars as fallback). Fetched once per page load; the response is
 * validated again here before any ID is placed in a script.
 */
let trackingRequest: Promise<TrackingSettings> | null = null;
function loadTrackingSettings(): Promise<TrackingSettings> {
  trackingRequest ??= fetch("/api/tracking")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => parseTrackingSettings(data))
    .catch(() => emptyTrackingSettings);
  return trackingRequest;
}

/**
 * Loads GA4 / Google Ads, GTM, Meta Pixels (up to 4) and TikTok Pixels
 * (up to 4) — only the ones configured — captures first-touch
 * attribution, and reports SPA page views. Nothing loads in /admin.
 * When NEXT_PUBLIC_REQUIRE_CONSENT=true, scripts load only after the
 * visitor accepts via the consent banner.
 */
export function Analytics() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    serverConsentSnapshot
  );
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [settings, setSettings] = useState<TrackingSettings | null>(null);
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    captureAttribution();
  }, []);

  const loadScripts = consent === "granted" && !isAdmin;

  useEffect(() => {
    if (!loadScripts) return;
    let cancelled = false;
    loadTrackingSettings().then((value) => {
      if (!cancelled) setSettings(value);
    });
    return () => {
      cancelled = true;
    };
  }, [loadScripts]);

  // SPA navigations: the snippets report the first page view themselves,
  // so only later route changes are reported here.
  useEffect(() => {
    if (!loadScripts || !settings) return;
    if (lastTrackedPath.current === null) {
      lastTrackedPath.current = pathname;
      return;
    }
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;
    trackPageView(pathname);
  }, [pathname, loadScripts, settings]);

  const grant = writeConsent;

  const { gtmId, googleAdsId } = analyticsConfig;
  const gaId = settings?.gaId ?? null;
  const metaPixelIds = settings?.metaPixelIds ?? [];
  const tiktokPixelIds = settings?.tiktokPixelIds ?? [];
  const gtagId = gaId ?? googleAdsId;

  return (
    <>
      {loadScripts && gtmId && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}
      {loadScripts && settings && gtagId && (
        <>
          <Script
            id="gtag-src"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`}
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${gaId ? `gtag('config', '${gaId}');` : ""}
${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}`}
          </Script>
        </>
      )}
      {loadScripts && metaPixelIds.length > 0 && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
${metaPixelIds.map((id) => `fbq('init','${id}');`).join("\n")}
fbq('track','PageView');`}
        </Script>
      )}
      {loadScripts && tiktokPixelIds.length > 0 && (
        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=d.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=d.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
${tiktokPixelIds.map((id) => `ttq.load('${id}');`).join("\n")}
ttq.page();}(window,document,'ttq');`}
        </Script>
      )}
      {requireConsent && consent === "pending" && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-taupe/40 bg-espresso p-4 text-cream"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm">
              We use analytics cookies to understand how visitors use this site
              and improve it. No personal details are sent to analytics tools.
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => grant("denied")}
                className="rounded-md border border-cream/40 px-4 py-2 text-sm hover:bg-cream/10"
              >
                Decline
              </button>
              <button
                onClick={() => grant("granted")}
                className="rounded-md bg-mustard px-4 py-2 text-sm font-semibold text-espresso hover:bg-mustard-light"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
