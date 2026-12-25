"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { budgetRanges, companySizes, leadSchema, problemAreas, type LeadInput } from "@/lib/leads";
import { industries } from "@/data/industries";
import { solutions } from "@/data/solutions";
import { buildRecommendation, type Recommendation } from "@/lib/recommendation";
import { getAttribution, deriveSourceMedium } from "@/lib/attribution";
import {
  trackBudgetSelected,
  trackLeadStarted,
  trackLeadSubmitted,
  trackSolutionSelected,
} from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Unique ID shared by the browser Pixel and the server Conversions API event. */
function newEventId(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
  } catch {
    // fall through
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

type FormStatus = "editing" | "submitting" | "success" | "error";

const steps = [
  { title: "About you", fields: ["name", "company_name", "email", "phone"] as const },
  { title: "Your business", fields: ["industry", "company_size", "current_tools"] as const },
  { title: "What's going wrong", fields: ["problem_areas", "problems", "interested_solutions", "budget_range"] as const },
  { title: "Anything else", fields: ["message"] as const },
];

const inputClass =
  "w-full rounded-lg border border-taupe/50 bg-white px-4 py-3 text-espresso placeholder:text-espresso/35 focus:border-dustyblue focus:outline-none focus:ring-2 focus:ring-dustyblue/30";
const labelClass = "mb-1.5 block text-sm font-semibold text-espresso";
const errorClass = "mt-1.5 text-sm font-medium text-red-700";

/** The featured subset of solutions offered as checkboxes on the form. */
const formSolutionSlugs = [
  "inventory-management",
  "staff-management",
  "invoicing",
  "financial-management",
  "order-management",
  "customer-management",
  "project-management",
  "attendance",
  "business-dashboards",
  "client-portal",
  "delivery-management",
  "custom-systems",
];

export function LeadForm() {
  const searchParams = useSearchParams();
  const preselectedIndustry = searchParams.get("industry") ?? "";
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<FormStatus>("editing");
  const [serverError, setServerError] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const startedTracked = useRef(false);

  const validIndustry = industries.some((i) => i.slug === preselectedIndustry)
    ? preselectedIndustry
    : "";

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      company_name: "",
      email: "",
      phone: "",
      industry: validIndustry,
      company_size: "",
      current_tools: "",
      problem_areas: [],
      problems: "",
      interested_solutions: [],
      budget_range: "",
      message: "",
      website: "",
    },
    mode: "onTouched",
  });

  const selectedSolutions = watch("interested_solutions") ?? [];
  const selectedProblemAreas = watch("problem_areas") ?? [];
  const selectedBudget = watch("budget_range");
  const selectedIndustry = watch("industry");

  const formSolutions = useMemo(
    () => solutions.filter((s) => formSolutionSlugs.includes(s.slug)),
    []
  );

  const markStarted = () => {
    if (!startedTracked.current) {
      startedTracked.current = true;
      trackLeadStarted();
    }
  };

  const toggleProblemArea = (area: (typeof problemAreas)[number]) => {
    const next = selectedProblemAreas.includes(area)
      ? selectedProblemAreas.filter((a) => a !== area)
      : [...selectedProblemAreas, area];
    setValue("problem_areas", next, { shouldValidate: false });
  };

  const toggleSolution = (slug: string) => {
    const next = selectedSolutions.includes(slug)
      ? selectedSolutions.filter((s) => s !== slug)
      : [...selectedSolutions, slug];
    setValue("interested_solutions", next, { shouldValidate: false });
    if (!selectedSolutions.includes(slug)) trackSolutionSelected(slug);
  };

  const nextStep = async () => {
    const valid = await trigger(steps[step].fields as unknown as (keyof LeadInput)[]);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const onSubmit = async (data: LeadInput) => {
    setStatus("submitting");
    setServerError(null);
    const attribution = getAttribution();
    const eventId = newEventId();
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, attribution, event_id: eventId }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null;

      if (!response.ok || !result?.ok) {
        setStatus("error");
        setServerError(
          result?.error ??
            "Something went wrong while sending your enquiry. Please try again."
        );
        return;
      }

      const { source } = deriveSourceMedium(attribution);
      trackLeadSubmitted({
        industry: data.industry || undefined,
        budget: data.budget_range || undefined,
        solutions: data.interested_solutions ?? [],
        source,
        landing_page: attribution.landing_page ?? undefined,
        eventId,
      });
      setRecommendation(
        buildRecommendation({
          industry: data.industry || undefined,
          interestedSolutions: data.interested_solutions ?? [],
          problemAreas: data.problem_areas ?? [],
          budget: data.budget_range || undefined,
        })
      );
      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
      setServerError(
        "We couldn't reach the server. Please check your connection and try again — or message us on WhatsApp."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-taupe/30 bg-white/80 p-6 shadow-card md:p-10" role="status">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 h-8 w-8 shrink-0 text-mustard-dark" aria-hidden="true" />
          <div>
            <h2 className="font-serif text-2xl font-bold text-espresso">
              Thank you. We&apos;ve received your enquiry.
            </h2>
            <p className="mt-2 leading-relaxed text-espresso/75">
              We&apos;ll review how your business works and get back to you.
            </p>
          </div>
        </div>
        {recommendation && (
          <div className="mt-8 rounded-xl bg-espresso p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-taupe">
              A first, honest read
            </p>
            <h3 className="mt-2 font-serif text-xl font-bold text-cream">
              {recommendation.headline}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {recommendation.systems.map((system) => (
                <li
                  key={system}
                  className="rounded-full bg-mustard/15 px-3.5 py-1.5 text-sm font-semibold text-mustard"
                >
                  {system}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-cream/75">
              {recommendation.advice}
            </p>
            <p className="mt-3 text-xs text-cream/50">
              This is an automatic first suggestion — the real recommendation
              comes after we&apos;ve understood your workflow.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={markStarted}
      noValidate
      className="rounded-xl border border-taupe/30 bg-white/80 p-5 shadow-card md:p-8"
    >
      {/* progress */}
      <div className="mb-8">
        <p className="text-sm font-semibold text-espresso/60">
          Step {step + 1} of {steps.length} — {steps[step].title}
        </p>
        <div className="mt-2 flex gap-1.5" aria-hidden="true">
          {steps.map((s, i) => (
            <span
              key={s.title}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                i <= step ? "bg-mustard" : "bg-taupe/30"
              )}
            />
          ))}
        </div>
      </div>

      {/* Honeypot — hidden from humans, present for bots */}
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {/* STEP 1 — contact */}
      <div className={cn(step !== 0 && "hidden")}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-name" className={labelClass}>Your name *</label>
            <input id="lead-name" className={inputClass} autoComplete="name" placeholder="e.g. Amina Bello" {...register("name")} />
            {errors.name && <p className={errorClass} role="alert">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="lead-company" className={labelClass}>Company / business name</label>
            <input id="lead-company" className={inputClass} autoComplete="organization" placeholder="e.g. Bello Stores" {...register("company_name")} />
          </div>
          <div>
            <label htmlFor="lead-email" className={labelClass}>Email *</label>
            <input id="lead-email" type="email" className={inputClass} autoComplete="email" placeholder="you@business.com" {...register("email")} />
            {errors.email && <p className={errorClass} role="alert">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="lead-phone" className={labelClass}>Phone (WhatsApp preferred) *</label>
            <input id="lead-phone" type="tel" className={inputClass} autoComplete="tel" placeholder="e.g. 0801 234 5678" {...register("phone")} />
            {errors.phone && <p className={errorClass} role="alert">{errors.phone.message}</p>}
          </div>
        </div>
      </div>

      {/* STEP 2 — business */}
      <div className={cn(step !== 1 && "hidden")}>
        <div className="grid gap-5">
          <div>
            <label htmlFor="lead-industry" className={labelClass}>What kind of business do you run?</label>
            <select id="lead-industry" className={inputClass} {...register("industry")}>
              <option value="">Select your industry…</option>
              {industries.map((industry) => (
                <option key={industry.slug} value={industry.slug}>
                  {industry.slug === "other" ? "Other / not listed" : industry.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="lead-size" className={labelClass}>How many staff / users?</label>
            <select id="lead-size" className={inputClass} {...register("company_size")}>
              <option value="">Select…</option>
              {companySizes.map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="lead-tools" className={labelClass}>
              What do you currently use to run things?
            </label>
            <input
              id="lead-tools"
              className={inputClass}
              placeholder="e.g. WhatsApp, Excel, notebooks, a POS…"
              {...register("current_tools")}
            />
          </div>
        </div>
      </div>

      {/* STEP 3 — problems, solutions, budget */}
      <div className={cn(step !== 2 && "hidden")}>
        <div className="grid gap-6">
          <fieldset>
            <legend className={labelClass}>
              Where are the biggest problems? *
            </legend>
            <p className="mb-2 text-sm text-espresso/55">
              Pick everything that applies — or &ldquo;I don&apos;t know
              yet&rdquo; and we&apos;ll figure it out together.
            </p>
            <div className="flex flex-wrap gap-2">
              {problemAreas.map((area) => {
                const checked = selectedProblemAreas.includes(area);
                return (
                  <label
                    key={area}
                    className={cn(
                      "cursor-pointer rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                      checked
                        ? "border-espresso bg-espresso text-cream"
                        : "border-taupe/50 bg-white text-espresso/75 hover:border-espresso/50"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleProblemArea(area)}
                      className="sr-only"
                    />
                    {area}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="lead-problems" className={labelClass}>
              Tell us more, in your own words
            </label>
            <p className="mb-2 text-sm text-espresso/55">
              What do you do manually, what keeps going wrong, what do you wish
              you could see at a glance?
            </p>
            <textarea
              id="lead-problems"
              rows={4}
              className={inputClass}
              placeholder="e.g. My stock keeps disappearing and I can't tell who has paid…"
              {...register("problems")}
            />
            {errors.problems && <p className={errorClass} role="alert">{errors.problems.message}</p>}
          </div>

          <fieldset>
            <legend className={labelClass}>
              Any systems you already suspect you need? <span className="font-normal text-espresso/50">(optional)</span>
            </legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {formSolutions.map((solution) => {
                const checked = selectedSolutions.includes(solution.slug);
                return (
                  <label
                    key={solution.slug}
                    className={cn(
                      "flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors",
                      checked
                        ? "border-mustard bg-mustard/15 text-espresso"
                        : "border-taupe/40 bg-white text-espresso/75 hover:border-dustyblue/60"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSolution(solution.slug)}
                      className="h-4 w-4 accent-[#b8901c]"
                    />
                    {solution.name}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className={labelClass}>
              Rough budget range <span className="font-normal text-espresso/50">(helps us recommend honestly)</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {budgetRanges.map((budget) => (
                <label
                  key={budget}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                    selectedBudget === budget
                      ? "border-espresso bg-espresso text-cream"
                      : "border-taupe/50 bg-white text-espresso/75 hover:border-espresso/50"
                  )}
                >
                  <input
                    type="radio"
                    value={budget}
                    className="sr-only"
                    {...register("budget_range", {
                      onChange: (e) => trackBudgetSelected(e.target.value),
                    })}
                  />
                  {budget}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      {/* STEP 4 — message */}
      <div className={cn(step !== 3 && "hidden")}>
        <label htmlFor="lead-message" className={labelClass}>
          Anything else you&apos;d like us to know?
        </label>
        <textarea
          id="lead-message"
          rows={4}
          className={inputClass}
          placeholder="Timelines, branches, existing software, anything at all…"
          {...register("message")}
        />
        <p className="mt-4 rounded-lg bg-dustyblue/10 p-4 text-sm leading-relaxed text-espresso/70">
          After you submit, we&apos;ll show you an instant first suggestion of
          the systems that may fit — and then review your enquiry properly and
          get back to you.
        </p>
      </div>

      {status === "error" && serverError && (
        <p className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800" role="alert">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {serverError}
        </p>
      )}

      {/* navigation */}
      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(s - 1, 0))}
            className="inline-flex items-center gap-2 rounded-lg border border-taupe/50 px-5 py-2.5 text-sm font-semibold text-espresso/75 hover:bg-cream-dark"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>
        ) : (
          <span />
        )}
        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex items-center gap-2 rounded-lg bg-espresso px-6 py-3 text-sm font-semibold text-cream hover:bg-espresso-light"
          >
            Continue
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 rounded-lg bg-mustard px-6 py-3 text-sm font-semibold text-espresso hover:bg-mustard-light disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Show Me What Crift Can Build
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        )}
      </div>
      {selectedIndustry && step === 0 && (
        <p className="mt-4 text-xs text-espresso/50">
          We&apos;ve noted you&apos;re coming from our{" "}
          {industries.find((i) => i.slug === selectedIndustry)?.name.toLowerCase()}{" "}
          page — you can change this in step 2.
        </p>
      )}
    </form>
  );
}
