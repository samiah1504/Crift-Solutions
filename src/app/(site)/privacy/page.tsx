import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Crift Solutions collects, uses and protects the information you share with us.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <Breadcrumbs
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy" },
        ]}
      />
      <article className="prose-crift mt-10">
        <h1 className="font-serif text-3xl font-bold text-espresso md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-espresso/55">
          This is a working policy prepared for review by legal counsel. Last
          updated: September 2026.
        </p>

        <div className="mt-8 space-y-8 leading-relaxed text-espresso/80">
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">1. Who we are</h2>
            <p className="mt-2">
              Crift Solutions (&ldquo;Crift&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;) builds custom business systems for businesses in
              Nigeria. This policy explains how we handle information collected
              through this website.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">
              2. Information we collect
            </h2>
            <p className="mt-2">When you contact us or submit an enquiry, we collect the information you provide, such as your name, company name, email address, phone number, industry, and details about your business needs. We also collect standard technical and marketing information, such as the page you arrived on, the source that referred you (for example a search engine or advertisement), and anonymous usage analytics.</p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">
              3. How we use your information
            </h2>
            <p className="mt-2">
              We use enquiry information solely to respond to you, understand
              your requirements, and manage our relationship with you. We use
              analytics information to understand how the website is used and to
              improve it. We do not sell your personal information.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">4. Analytics and cookies</h2>
            <p className="mt-2">
              This website may use analytics and advertising tools (such as
              Google Analytics, the Meta Pixel and the TikTok Pixel) to measure
              visits and marketing performance. We do not send your name, email
              address or phone number to these tools in readable form. When you
              submit an enquiry, we may share your email address, phone number
              and name with Meta in a securely hashed (one-way encrypted) form
              through Meta&apos;s Conversions API, so we can measure which of our
              adverts lead to enquiries. Meta uses this only to match the
              enquiry to an advert and cannot read the original details from it.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">5. Storage and security</h2>
            <p className="mt-2">
              Enquiry data is stored securely with access limited to authorised
              Crift staff. We apply reasonable technical and organisational
              measures to protect it.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">6. Your rights</h2>
            <p className="mt-2">
              Subject to applicable law, including the Nigeria Data Protection
              Act, you may request access to, correction of, or deletion of your
              personal information by contacting us at{" "}
              <a href={`mailto:${contactEmail}`} className="font-medium text-dustyblue-dark underline">
                {contactEmail}
              </a>
              .
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">7. Changes</h2>
            <p className="mt-2">
              We may update this policy from time to time. The latest version
              will always be available on this page.
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
