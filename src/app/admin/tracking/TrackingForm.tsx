"use client";

import { useActionState } from "react";
import {
  MAX_META_PIXELS,
  MAX_TIKTOK_PIXELS,
  type TrackingSettings,
} from "@/lib/tracking";
import { saveTrackingSettings, type SaveTrackingState } from "./actions";

const inputClass =
  "w-full rounded-lg border bg-white px-3 py-2.5 font-mono text-sm text-espresso placeholder:font-sans placeholder:text-espresso/35 focus:border-dustyblue focus:outline-none focus:ring-2 focus:ring-dustyblue/30";

function IdField({
  name,
  label,
  defaultValue,
  placeholder,
  error,
  inputMode,
}: {
  name: string;
  label: string;
  defaultValue: string;
  placeholder: string;
  error?: string;
  inputMode?: "numeric" | "text";
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-semibold text-espresso">
        {label}
      </label>
      <input
        id={name}
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        inputMode={inputMode}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${inputClass} ${error ? "border-red-500" : "border-taupe/50"}`}
      />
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

export function TrackingForm({ settings }: { settings: TrackingSettings }) {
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
        help={`Up to ${MAX_META_PIXELS} Pixel / Dataset IDs (numbers only). Find them in Meta Events Manager → Data sources.`}
      >
        {Array.from({ length: MAX_META_PIXELS }, (_, i) => (
          <IdField
            key={i}
            name={`meta_${i}`}
            label={`Meta Pixel ${i + 1}`}
            defaultValue={settings.metaPixelIds[i] ?? ""}
            placeholder="e.g. 1234567890123456"
            inputMode="numeric"
            error={errors[`meta_${i}`]}
          />
        ))}
      </Section>

      <Section
        title="TikTok Pixels"
        help={`Up to ${MAX_TIKTOK_PIXELS} Pixel IDs. Find them in TikTok Ads Manager → Tools → Events → Web events.`}
      >
        {Array.from({ length: MAX_TIKTOK_PIXELS }, (_, i) => (
          <IdField
            key={i}
            name={`tiktok_${i}`}
            label={`TikTok Pixel ${i + 1}`}
            defaultValue={settings.tiktokPixelIds[i] ?? ""}
            placeholder="e.g. CABC123DEF456GHI789J"
            error={errors[`tiktok_${i}`]}
          />
        ))}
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
