import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing use of the Crift Solutions website.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <Breadcrumbs
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Terms of Service", href: "/terms" },
        ]}
      />
      <article className="mt-10">
        <h1 className="font-serif text-3xl font-bold text-espresso md:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-espresso/55">
          These are working terms prepared for review by legal counsel. Last
          updated: September 2026.
        </p>

        <div className="mt-8 space-y-8 leading-relaxed text-espresso/80">
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">1. About this website</h2>
            <p className="mt-2">
              This website is operated by Crift Solutions. By using it, you
              accept these terms.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">2. Information, not advice</h2>
            <p className="mt-2">
              Content on this website — including descriptions of systems and
              indicative pricing ranges — is provided for general information.
              It does not constitute an offer, a quotation, or professional
              advice. Specific engagements are governed by a separate written
              agreement between you and Crift Solutions.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">3. Indicative pricing</h2>
            <p className="mt-2">
              Pricing ranges shown on this website are indicative only. Final
              pricing depends on the scope agreed in writing for each project.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">4. Illustrative examples</h2>
            <p className="mt-2">
              Dashboard mockups and figures shown on this website are
              illustrative examples of what systems can look like. They do not
              represent real client data.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">5. Intellectual property</h2>
            <p className="mt-2">
              The content, design and branding of this website belong to Crift
              Solutions and may not be reproduced without permission.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">6. Liability</h2>
            <p className="mt-2">
              To the extent permitted by law, Crift Solutions is not liable for
              loss arising from reliance on general information published on
              this website.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso">7. Contact</h2>
            <p className="mt-2">
              Questions about these terms:{" "}
              <a href={`mailto:${contactEmail}`} className="font-medium text-dustyblue-dark underline">
                {contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
