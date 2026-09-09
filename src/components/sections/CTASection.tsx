import { CTAButton } from "@/components/ui/CTAButton";
import { WhatsAppInlineButton } from "@/components/WhatsAppButton";

/**
 * Reusable end-of-page conversion section on an espresso background.
 */
export function CTASection({
  headline,
  copy,
  primaryLabel = "Let's Figure It Out",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  whatsappMessage,
  footnote,
}: {
  headline: string;
  copy: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  whatsappMessage?: string;
  footnote?: string;
}) {
  return (
    <section className="bg-espresso">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-24 lg:px-8">
        <h2 className="font-serif text-3xl font-bold leading-tight text-cream md:text-4xl">
          {headline}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream/75 md:text-lg">
          {copy}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CTAButton href={primaryHref} size="lg" withArrow>
            {primaryLabel}
          </CTAButton>
          {secondaryLabel && secondaryHref && (
            <CTAButton href={secondaryHref} variant="outline-light" size="lg">
              {secondaryLabel}
            </CTAButton>
          )}
          {whatsappMessage && (
            <WhatsAppInlineButton
              message={whatsappMessage}
              location="cta_section"
              label="WhatsApp Crift"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-cream/40 px-7 py-3.5 text-base font-semibold text-cream transition-colors hover:bg-cream/10"
            />
          )}
        </div>
        {footnote && <p className="mt-5 text-sm text-cream/55">{footnote}</p>}
      </div>
    </section>
  );
}
