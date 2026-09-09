import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQ } from "@/components/ui/FAQ";
import { absoluteUrl } from "@/lib/site";
import type { FAQItem } from "@/data/types";

const faqs: FAQItem[] = [
  {
    question: "Do I need to know exactly what software I need?",
    answer:
      "No. Tell us what you currently do and what isn't working. We'll help identify the system that makes sense — and we'll also tell you what doesn't need to be built.",
  },
  {
    question: "Do I need to build the entire system at once?",
    answer:
      "No. You can start with one module — often from ₦500K — and expand later. Everything we build is designed to connect as your business grows.",
  },
  {
    question: "Can you build something specifically for my industry?",
    answer:
      "Yes. We build around your actual workflow, not a generic template. Our industry pages show what we typically build for schools, retail, fashion, clinics, logistics and more.",
  },
  {
    question: "Can you integrate invoicing and accounting?",
    answer:
      "Yes, depending on your requirements and the accounting workflow you need. Operational invoicing, payments and expense tracking are core to what we build, and we integrate with external accounting tools where required.",
  },
  {
    question: "Can my staff use the system from their phones?",
    answer:
      "Yes. Systems can be designed for desktop, tablet and mobile use — field staff, tailors, drivers and storekeepers typically work from their phones.",
  },
  {
    question: "Can I have different staff permissions?",
    answer:
      "Yes. Access is role-based, so each staff member sees only what their role requires, and sensitive actions are logged.",
  },
  {
    question: "Can I manage multiple branches?",
    answer:
      "Yes, where required. Each branch runs its own operations while you see everything combined — including transfers between branches.",
  },
  {
    question: "Can you migrate my Excel data?",
    answer:
      "Yes, where the data is structured and suitable for migration. Most clients start with their existing records already in the system, not from empty screens.",
  },
  {
    question: "Do you provide training?",
    answer:
      "Yes. Implementation and staff training can be included — the project isn't finished when the code is; it's finished when your team is using it.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Support and maintenance options are available, and new modules can be added as your business evolves. You're not left alone with the system.",
  },
];

export function HomeFAQSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
    url: absoluteUrl("/"),
  };

  return (
    <section className="bg-cream-dark/60">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <SectionHeading
          eyebrow="Questions business owners ask us"
          title="Frequently asked questions"
        />
        <FAQ items={faqs} />
      </div>
    </section>
  );
}
