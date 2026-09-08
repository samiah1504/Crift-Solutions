import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTAButton } from "@/components/ui/CTAButton";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
          <p className="font-serif text-6xl font-bold text-mustard-dark">404</p>
          <h1 className="mt-4 font-serif text-3xl font-bold text-espresso">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-3 max-w-md text-espresso/70">
            The page you&apos;re looking for may have moved. Here are some
            useful places to continue:
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/" variant="dark">
              Back to Home
            </CTAButton>
            <CTAButton href="/industries" variant="secondary">
              Browse Industries
            </CTAButton>
            <CTAButton href="/contact">Talk to Crift</CTAButton>
          </div>
          <p className="mt-8 text-sm text-espresso/55">
            Or explore{" "}
            <Link href="/solutions" className="font-medium text-dustyblue-dark underline">
              what we can build
            </Link>{" "}
            for your business.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
