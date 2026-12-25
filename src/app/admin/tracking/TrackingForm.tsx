"use client";

import { useActionState } from "react";
import {
  MAX_META_PIXELS,
  MAX_TIKTOK_PIXELS,
  type TrackingSettings,
} from "@/lib/tracking";
import { saveTrackingSettings, type SaveTrackingState } from "./actions";

const inputClass =
  "w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-espresso placeholder:font-sans placeholder:text-espresso/35 focus:border-dustyblue focus:outline-none focus:ring-2 focus:ring-dustyblue/30";

function IdField({
  name,
  label,
  defaultValue,
  placeholder,
  error,
  inputMode,
  type = "text",
  mono = true,
  capitalize = "characters",
  help,
}: {
  name: string;
  label: string;
  defaultValue: string;
  placeholder: string;
  error?: string;
  inputMode?: "numeric" | "text";
  type?: "text" | "password";
  mono?: boolean;
  capitalize?: "characters" | "none" | "words";
  help?: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-semibold text-espresso">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        inputMode={inputMode}
        autoComplete={type === "password" ? "new-password" : "off"}
        autoCapitalize={capitalize}
        spellCheck={false}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${inputClass} ${mono ? "font-mono" : "font-sans"} ${error ? "border-red-500" : "border-taupe/50"}`}
      />
      {help && !error && <p className="mt-1 text-xs text-espresso/55">{help}</p>}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function Section({ title, help, children }: { title: string; help: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-taupe/30 bg-white/80 p-5">
      <h2 className="font-serif text-lg font-bold text-espresso">{title}</h2>
      <p className="mt-1 text-sm text-espresso/60">{help}</p>
      <div className="mt-4 space-y-3">{children}</div>
    </section>
  );
}

const initialState: SaveTrackingState = { status: "idle" };

function PixelCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-3 rounded-lg border border-taupe/30 bg-cream/40 p-4">
      <legend className="px-1 text-xs font-bold uppercase tracking-wide text-espresso/55">{title}</legend>
      {children}
    </fieldset>
  );
}

export function TrackingForm({
  settings,
  savedTokens,
  testEventCode,
}: {
  settings: TrackingSettings;
  /** Pixel ID → masked token (e.g. ••••a1B2). Real tokens never reach the browser. */
  savedTokens: Record<string, string>;
  testEventCode: string | null;
}) {
  const [state, formAction, pending] = useActionState(saveTrackingSettings, initialState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="mt-6 space-y-5">
      <Section
        title="Google Analytics"
        help="Your GA4 Measurement ID. Find it in Google Analytics → Admin → Data streams → your website."
      >
        <IdField
          name="ga_id"
          label="Measurement ID"
          defaultValue={settings.gaId ?? ""}
          placeholder="G-XXXXXXXXXX"
          error={errors.ga_id}
        />
      </Section>

      <Section
        title="Meta (Facebook & Instagram) Pixels"
        help={`Up to ${MAX_META_PIXELS} pixels. For each one, give it a name so you know which is which, paste its Pixel / Dataset ID (numbers only), and optionally its Conversions API access token. Find both in Meta Events Manager → your dataset → Settings.`}
      >
        {Array.from({ length: MAX_META_PIXELS }, (_, i) => {
          const id = settings.metaPixelIds[i] ?? "";
          const savedToken = id ? savedTokens[id] : undefined;
          return (
            <PixelCard key={i} title={`Meta Pixel ${i + 1}`}>
              <IdField
                name={`meta_name_${i}`}
                label="Name"
                defaultValue={id ? settings.metaPixelNames[id] ?? "" : ""}
                placeholder="e.g. Crift main ads account"
                mono={false}
                capitalize="words"
              />
              <IdField
                name={`meta_${i}`}
                label="Pixel ID"
                defaultValue={id}
                placeholder="e.g. 1234567890123456"
                inputMode="numeric"
                error={errors[`meta_${i}`]}
              />
              <IdField
                name={`meta_token_${i}`}
                label="Conversions API access token (optional)"
                type="password"
                defaultValue=""
                placeholder={savedToken ? `Saved ${savedToken} · leave empty to keep` : "Paste token to enable server-side tracking"}
                capitalize="none"
                error={errors[`meta_token_${i}`]}
                help={
                  savedToken
                    ? "A token is saved and leads are also sent to Meta from the server. If you change the Pixel ID, paste its token again."
                    : "Makes lead tracking accurate even when ad blockers or iPhone privacy settings block the pixel."
                }
              />
              {savedToken && (
                <label className="flex items-center gap-2 text-xs text-espresso/70">
                  <input type="checkbox" name={`meta_token_clear_${i}`} className="h-4 w-4" />
                  Remove the saved token
                </label>
              )}
            </PixelCard>
          );
        })}
        <IdField
          name="meta_test_code"
          label="Test event code (optional, for checking the setup)"
          defaultValue={testEventCode ?? ""}
          placeholder="e.g. TEST12345"
          error={errors.meta_test_code}
          help="From Events Manager → Test events. While this is set, server events show under Test events. Remove it once you've confirmed it works."
        />
      </Section>

      <Section
        title="TikTok Pixels"
        help={`Up to ${MAX_TIKTOK_PIXELS} pixels, each with a name so you know which is which. Find them in TikTok Ads Manager → Tools → Events → Web events.`}
      >
        {Array.from({ length: MAX_TIKTOK_PIXELS }, (_, i) => {
          const id = settings.tiktokPixelIds[i] ?? "";
          return (
            <PixelCard key={i} title={`TikTok Pixel ${i + 1}`}>
              <IdField
                name={`tiktok_name_${i}`}
                label="Name"
                defaultValue={id ? settings.tiktokPixelNames[id] ?? "" : ""}
                placeholder="e.g. Crift TikTok ads"
                mono={false}
                capitalize="words"
              />
              <IdField
                name={`tiktok_${i}`}
                label="Pixel ID"
                defaultValue={id}
                placeholder="e.g. CABC123DEF456GHI789J"
                error={errors[`tiktok_${i}`]}
              />
            </PixelCard>
          );
        })}
      </Section>

      <div className="sticky bottom-0 -mx-4 border-t border-taupe/30 bg-cream/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
        {state.message && (
          <p
            role={state.status === "error" ? "alert" : "status"}
            className={`mb-3 rounded-lg p-3 text-sm font-medium ${
              state.status === "error" ? "bg-red-50 text-red-800" : "bg-green-50 text-green-800"
            }`}
          >
            {state.message}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-espresso px-4 py-3 text-sm font-semibold text-cream hover:bg-espresso-light disabled:opacity-60 sm:w-auto sm:px-6"
        >
          {pending ? "Saving…" : "Save tracking settings"}
        </button>
      </div>
    </form>
  );
}
