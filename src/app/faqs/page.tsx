import Link from "next/link";
import PageHero from "@/components/layout/PageHero";

export const metadata = {
  title: "FAQs",
  description:
    "Find answers about Pro MEP Solution's MEP design, construction cost estimation, quantity takeoffs, and CAD drafting services.",
};

const faqs = [
  {
    question: "What services does Pro MEP Solution provide?",
    answer:
      "We provide MEP design, construction cost estimation, quantity takeoffs, and CAD drafting support. The exact deliverables depend on the project scope.",
  },
  {
    question: "Who can work with your team?",
    answer:
      "Our services support contractors, architects, developers, engineering consultants, and other construction professionals.",
  },
  {
    question: "What information should I send to request a quote?",
    answer:
      "Share the project type, location, available drawings or plans, specifications, required services, and your target deadline. If some details are not ready, send what you have and we can discuss the scope.",
  },
  {
    question: "Do you support both residential and commercial projects?",
    answer:
      "Yes. We support residential and commercial projects. Contact us with your project details so we can confirm the services and deliverables needed.",
  },
  {
    question: "What is included in a quantity takeoff or cost estimate?",
    answer:
      "Depending on the agreed scope and available documents, deliverables may include organized quantities, material takeoffs, BOQs, and cost estimates.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Turnaround depends on project size, complexity, drawing quality, and requested services. We confirm an estimated schedule after reviewing the project scope.",
  },
  {
    question: "Can you work with existing CAD drawings?",
    answer:
      "Share the existing drawings and explain what updates or drafting support you need. We will review the files and confirm the appropriate scope before starting.",
  },
  {
    question: "How do I get started?",
    answer:
      "Use the contact form to tell us about your project. Include the service you need and any deadlines, and our team will follow up to discuss next steps.",
  },
];

export default function FAQs() {
  return (
    <main>
      <PageHero
        title="Frequently Asked Questions"
        intro="Helpful information about our MEP design, estimating, quantity takeoff, and CAD drafting services."
      />
      <section className="container-wide py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="eyebrow mb-4">How we can help</div>
          <h2 className="mb-8 text-3xl leading-tight md:text-4xl">
            Answers to common project questions
          </h2>
          <div className="faq-list space-y-4">
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="rounded-xl border border-slate-200 bg-white px-5 py-5 shadow-sm md:px-7"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-5 text-lg font-semibold text-brand-ink">
                  {question}
                </summary>
                <p className="mt-4 max-w-3xl pr-8 leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-brand-cream py-12 md:py-16">
        <div className="container-wide flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl leading-tight md:text-4xl">Have another question?</h2>
            <p className="mt-3 text-slate-600">
              Tell us about your project and we&apos;ll help you find the right next step.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center bg-brand-burgundy px-6 py-4 text-sm font-bold text-white transition hover:bg-brand-gold hover:text-brand-ink"
          >
            CONTACT US →
          </Link>
        </div>
      </section>
    </main>
  );
}
