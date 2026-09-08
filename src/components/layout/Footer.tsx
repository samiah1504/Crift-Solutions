import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { listedIndustries } from "@/data/industries";
import { contactEmail, phoneLink, phoneNumber, siteConfig, whatsappLink, whatsappNumber } from "@/lib/site";

const companyLinks = [
  { name: "What We Build", href: "/solutions" },
  { name: "Industries", href: "/industries" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Pricing", href: "/pricing" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const solutionLinks = [
  { name: "Inventory Management", href: "/solutions#operations" },
  { name: "Staff Management", href: "/solutions#people" },
  { name: "Invoicing & Receipts", href: "/solutions#money" },
  { name: "Customer Portals", href: "/solutions#customers" },
  { name: "Business Dashboards", href: "/solutions#control" },
  { name: "Workflow Automation", href: "/solutions#automation" },
];

export function Footer() {
  const industriesColA = listedIndustries.slice(0, 8);
  const industriesColB = listedIndustries.slice(8);

  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 lg:pr-10">
            <Link href="/" aria-label="Crift Solutions — home">
              <Logo variant="light" />
            </Link>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-mustard">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/70">
              We turn the way your business works into software — from one
              focused tool to a complete platform for running your business.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {whatsappNumber && (
                <li>
                  <a
                    href={whatsappLink("Hello Crift, I'd like to talk about a system for my business.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cream/80 hover:text-mustard"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp us
                  </a>
                </li>
              )}
              {phoneNumber && (
                <li>
                  <a
                    href={phoneLink()}
                    className="inline-flex items-center gap-2 text-cream/80 hover:text-mustard"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {phoneNumber}
                  </a>
                </li>
              )}
              <li>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-2 text-cream/80 hover:text-mustard"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {contactEmail}
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer — company">
            <h2 className="text-sm font-bold uppercase tracking-wider text-taupe">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/75 hover:text-mustard">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer — solutions">
            <h2 className="text-sm font-bold uppercase tracking-wider text-taupe">
              Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {solutionLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-cream/75 hover:text-mustard">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer — industries">
            <h2 className="text-sm font-bold uppercase tracking-wider text-taupe">
              Industries
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-x-6">
              <ul className="space-y-2.5 text-sm">
                {[...industriesColA, ...industriesColB].map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="text-cream/75 hover:text-mustard"
                    >
                      {industry.shortName}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/industries/other" className="text-cream/75 hover:text-mustard">
                    Other Businesses
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Crift Solutions. All rights reserved.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacy" className="hover:text-mustard">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-mustard">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
