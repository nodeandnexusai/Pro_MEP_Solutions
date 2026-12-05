import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "FAQs",
  description:
    "Find answers about Pro MEP Solution's MEP design, construction cost estimation, quantity takeoffs, and CAD drafting services.",
  path: "/faqs",
});

const faqs = [
  {
    question: "What do you need to start the MEP design?",
    answer:
      "We need architectural plans in PDF or DWG format, the project scope, and any applicable local code or permit requirements.",
  },
  {
    question: "What does your MEP service include?",
    answer:
      "Our MEP service can include mechanical, electrical, and plumbing layouts, calculations, and typical installation details, depending on the project scope.",
  },
  {
    question: "Can you work with PDF files or sketches if I don't have CAD drawings?",
    answer:
      "Yes. We can work from PDF drawings, sketches, images, or existing CAD files and develop the required MEP plans based on the information provided.",
  },
  {
    question: "Do you provide PE stamping and a valid professional license seal?",
    answer:
      "Where required and available for the project, PE stamping can be coordinated through a qualified Professional Engineer licensed in the applicable U.S. state. The engineer's license number, seal, and signature are included where required and agreed for permit submission.",
  },
  {
    question: "Can you design MEP plans according to local building codes?",
    answer:
      "Yes. We prepare designs based on the applicable project requirements and the local codes, standards, and permit requirements provided for the project.",
  },
  {
    question: "What file formats will I receive?",
    answer:
      "Depending on the agreed package, we can provide professional PDF drawings and editable CAD/DWG files for coordination, review, and permit submission.",
  },
  {
    question: "Do you provide permit-ready MEP drawings?",
    answer:
      "We can prepare professional MEP drawings for permit submission and construction based on the agreed scope and applicable local requirements. Permit approval is determined by the authority having jurisdiction.",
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
