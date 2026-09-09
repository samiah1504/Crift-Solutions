import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppButton";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="pb-16 md:pb-0">
        {children}
      </main>
      <Footer />
      <WhatsAppFloatingButton />
      <StickyMobileCTA />
    </>
  );
}
