"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { analyticsConfig } from "@/lib/site";
import { captureAttribution } from "@/lib/attribution";
import { track } from "@/lib/analytics";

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
 * Loads GA4, GTM and Meta Pixel (only the ones configured via env vars),
 * captures first-touch attribution, and reports SPA page views.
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

  useEffect(() => {
    captureAttribution();
  }, []);

  // SPA navigations: report page_view on route change (initial load is
  // reported by the GA/GTM snippets themselves).
  useEffect(() => {
    if (consent !== "granted") return;
    track("page_view", { page_path: pathname });
  }, [pathname, consent]);

  const grant = writeConsent;

  const { gaId, gtmId, metaPixelId, googleAdsId } = analyticsConfig;
  const loadScripts = consent === "granted";

  return (
    <>
      {loadScripts && gtmId && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}
      {loadScripts && (gaId || googleAdsId) && (
        <>
          <Script
            id="gtag-src"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId ?? googleAdsId}`}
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
      {loadScripts && metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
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
