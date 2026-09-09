import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CircleCheck, ShieldCheck } from "lucide-react";
import { getIndustry, industrySlugs, listedIndustries } from "@/data/industries";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ } from "@/components/ui/FAQ";
import { DashboardMockup } from "@/components/mockups/DashboardMockup";
import { IndustryVisual } from "@/components/mockups/IndustryVisual";
import { WorkflowDiagram } from "@/components/sections/WorkflowDiagram";
import { CTASection } from "@/components/sections/CTASection";
import { WhatsAppInlineButton } from "@/components/WhatsAppButton";
import { IndustryViewTracker } from "@/components/analytics/IndustryViewTracker";
import { absoluteUrl, siteConfig } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: industry.seo.title,
    description: industry.seo.description,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: industry.seo.title,
      description: industry.seo.description,
      url: absoluteUrl(`/industries/${industry.slug}`),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: industry.seo.title,
      description: industry.seo.description,
    },
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const otherIndustries = listedIndustries
    .filter((i) => i.slug !== industry.slug)
    .slice(0, 4);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${industry.name} management systems`,
    description: industry.seo.description,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: { "@type": "Country", name: "Nigeria" },
    url: absoluteUrl(`/industries/${industry.slug}`),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: industry.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const whatsappMessage = `Hello Crift, I run a business in ${industry.name.toLowerCase()} and I'd like to discuss a system for it.`;

  return (
    <>
      <IndustryViewTracker industry={industry.name} slug={industry.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ============ HERO ============ */}
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 md:pb-20 lg:px-8">
        <Breadcrumbs
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Industries", href: "/industries" },
            { name: industry.shortName, href: `/industries/${industry.slug}` },
          ]}
        />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-espresso sm:text-5xl">
              {industry.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-espresso/75">
              {industry.hero.subheadline}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton
                href={`/contact?industry=${industry.slug}`}
                size="lg"
                withArrow
              >
                Get a System Recommendation
              </CTAButton>
              <WhatsAppInlineButton
                message={whatsappMessage}
                location={`industry_hero_${industry.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-espresso/20 px-7 py-3.5 text-base font-semibold text-espresso transition-colors hover:border-espresso/40 hover:bg-white/50"
              />
            </div>
          </div>
          <Reveal>
            <IndustryVisual
              slug={industry.slug}
              className="h-56 rounded-xl border border-taupe/30 shadow-card md:h-72"
            />
          </Reveal>
        </div>
      </section>

      {/* ============ UNDERSTANDING ============ */}
      <section className="bg-cream-dark/60">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <p className="border-l-4 border-mustard pl-5 font-serif text-xl leading-relaxed text-espresso/85 md:text-2xl">
            {industry.understanding}
          </p>
        </div>
      </section>

      {/* ============ PROBLEMS ============ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Sound familiar?"
          title="The problems we hear from businesses like yours"
          description="Each of these has a system answer — and you only build the ones you need."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {industry.problems.map((problem, i) => (
            <Reveal key={problem.pain} delay={(i % 2) * 80}>
              <div className="h-full rounded-xl border border-taupe/30 bg-white/70 p-5 shadow-card">
                <p className="font-serif text-lg font-semibold leading-snug text-espresso">
                  &ldquo;{problem.pain}&rdquo;
                </p>
                <p className="mt-3 flex items-start gap-2 text-sm font-medium text-dustyblue-dark">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {problem.answer}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ SYSTEMS ============ */}
      <section className="bg-espresso">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="What Crift can build"
            title={`Systems we build for ${industry.shortName.toLowerCase()}`}
            description="Individually, in combinations, or as one complete platform."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {industry.systems.map((system) => (
              <div
                key={system.name}
                className="rounded-lg border border-cream/12 bg-cream/5 p-4 transition-colors hover:border-mustard/40"
              >
                <h3 className="font-semibold text-cream">{system.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/65">
                  {system.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED SYSTEM ============ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-dustyblue-dark">
              Featured system
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-espresso md:text-4xl">
              {industry.featured.name}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-espresso/75">
              {industry.featured.intro}
            </p>
            <ul className="mt-6 space-y-3">
              {industry.featured.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-mustard-dark" aria-hidden="true" />
                  <span className="text-espresso/80">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:sticky lg:top-24">
            <DashboardMockup title={industry.dashboard.title} stats={industry.dashboard.stats} />
          </div>
        </div>
      </section>

      {/* ============ WORKFLOW ============ */}
      <section className="bg-cream-dark/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <SectionHeading
            eyebrow="Your workflow, in the system"
            title={industry.workflow.title}
          />
          <WorkflowDiagram steps={industry.workflow.steps} />
        </div>
      </section>

      {/* ============ PORTAL (where relevant) ============ */}
      {industry.portal && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="grid items-center gap-10 rounded-2xl bg-dustyblue/10 p-6 md:p-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-dustyblue-dark">
                Give {industry.portal.audience} their own window
              </p>
              <h2 className="font-serif text-3xl font-bold text-espresso">
                {industry.portal.name}
              </h2>
              <p className="mt-3 text-espresso/75">
                Fewer calls, fewer repeated questions — because {industry.portal.audience} can
                securely see what you choose to show them.
              </p>
            </div>
            <ul className="space-y-2.5">
              {industry.portal.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 rounded-lg bg-white/70 px-4 py-3 text-sm text-espresso/85 shadow-card">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-dustyblue-dark" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ============ PRICING + START SMALL ============ */}
      <section className="bg-espresso">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="Indicative investment"
            title="What this typically costs"
          />
          {industry.pricing.modules && industry.pricing.modules.length > 0 && (
            <div className="mb-5 rounded-xl border border-cream/15 bg-cream/5 p-5 md:p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-taupe">
                Individual systems
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {industry.pricing.modules.map((m) => (
                  <li
                    key={m.name}
                    className="flex items-center justify-between gap-3 rounded-lg bg-cream/8 px-4 py-3"
                  >
                    <span className="text-sm font-medium text-cream/85">{m.name}</span>
                    <span className="shrink-0 text-sm font-bold text-mustard">{m.from}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-cream/15 bg-cream/5 p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-taupe">
                Start small
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-cream">
                {industry.pricing.focusedRange}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                {industry.pricing.focusedLabel}
              </p>
            </div>
            <div className="rounded-xl border border-mustard/50 bg-mustard/10 p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-mustard">
                Complete {industry.shortName.toLowerCase()} system
              </p>
              <p className="mt-2 font-serif text-3xl font-bold text-cream">
                {industry.pricing.completeRange}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                {industry.pricing.completeLabel} Everything above can eventually
                connect into one platform.
              </p>
            </div>
          </div>
          {industry.pricing.note && (
            <p className="mt-6 text-center text-sm text-cream/60">{industry.pricing.note}</p>
          )}
          <p className="mt-3 text-center text-xs leading-relaxed text-cream/45">
            Indicative ranges only — final pricing depends on users, modules,
            integrations, workflow complexity, security requirements and
            implementation scope.
          </p>
          <div className="mt-8 text-center">
            <CTAButton href={`/contact?industry=${industry.slug}`} size="lg" withArrow>
              Start With One Problem
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Questions we're often asked"
          title={`${industry.shortName} — frequently asked questions`}
        />
        <FAQ items={industry.faqs} />
      </section>

      {/* ============ OTHER INDUSTRIES ============ */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <h2 className="mb-6 text-center font-serif text-2xl font-bold text-espresso">
          Run a different kind of business?
        </h2>
        <div className="flex flex-wrap justify-center gap-2.5">
          {otherIndustries.map((otherIndustry) => (
            <Link
              key={otherIndustry.slug}
              href={`/industries/${otherIndustry.slug}`}
              className="rounded-full border border-taupe/40 bg-white/70 px-4 py-2 text-sm font-medium text-espresso/75 transition-colors hover:border-dustyblue hover:text-espresso"
            >
              {otherIndustry.shortName}
            </Link>
          ))}
          <Link
            href="/industries"
            className="rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-espresso-light"
          >
            All industries →
          </Link>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <CTASection
        headline={`Tell us how your ${industry.shortName.toLowerCase()} business works.`}
        copy="You don't need a technical specification. Describe what you do manually today, what keeps going wrong, or what you wish you could see from one dashboard — we'll recommend what should be built."
        primaryLabel="Get a System Recommendation"
        primaryHref={`/contact?industry=${industry.slug}`}
        whatsappMessage={whatsappMessage}
      />
    </>
  );
}
