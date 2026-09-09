import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";
import { HeroDashboard } from "./HeroDashboard";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-taupe/25 bg-cream">
      {/* subtle decorative field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mustard/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-dustyblue/10 blur-2xl"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 md:pb-16 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div>
          <p className="mb-4 inline-block rounded-full border border-dustyblue/40 bg-dustyblue/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-dustyblue-dark">
            Business Systems. Real Progress.
          </p>
          <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-espresso sm:text-5xl xl:text-[3.4rem]">
            Stop running your business from WhatsApp, spreadsheets and memory.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-espresso/75">
            Crift builds custom business systems around the way your business
            actually works — from staff management and inventory to invoicing,
            accounting, orders, projects and complete business operations.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/contact" size="lg" withArrow>
              Build My Business System
            </CTAButton>
            <CTAButton href="/solutions" variant="dark" size="lg">
              See What We Can Build
            </CTAButton>
          </div>
          <p className="mt-6 max-w-xl rounded-lg border-l-4 border-mustard bg-mustard/10 px-4 py-3 text-base font-medium text-espresso">
            You don&apos;t need to know what software you need.{" "}
            <span className="text-espresso/70">Tell us what isn&apos;t working.</span>
          </p>
        </div>
        <Reveal>
          <HeroDashboard />
        </Reveal>
      </div>
    </section>
  );
}
