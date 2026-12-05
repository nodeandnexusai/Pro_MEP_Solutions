import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how Pro MEP Solution handles information submitted through its website contact form.",
  path: "/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <main>
      <PageHero
        title="Privacy Policy"
        intro="How we handle information you share with Pro MEP Solution through this website."
      />
      <article className="container-wide max-w-5xl py-14 md:py-20">
        <p className="mb-10 text-sm text-slate-500">Last updated: December 5, 2026</p>

        <section className="mb-9">
          <h2 className="mb-3 text-2xl">Information you provide</h2>
          <p className="leading-7 text-slate-600">
            When you use our contact form, we collect the name and email address you provide,
            your project message, and your phone number if you choose to include it. Please do not
            submit passwords, payment details, or other sensitive information through the form.
          </p>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-2xl">How we use your information</h2>
          <p className="leading-7 text-slate-600">
            We use the information in your inquiry to understand your project, respond to you, and
            discuss requested services or estimates. We do not use the contact form as a mailing
            list signup.
          </p>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-2xl">Form processing and service providers</h2>
          <p className="leading-7 text-slate-600">
            Our website contact form is provided through Formspree. When you submit the form, the
            information is sent to Formspree to process the submission and deliver its notification
            to the configured recipient. Formspree may process or retain submission data under its
            own terms and privacy practices. Review the{" "}
            <a
              href="https://formspree.io/legal/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-brand-burgundy underline"
            >
              Formspree Privacy Policy
            </a>{" "}
            for details.
          </p>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-2xl">Retention and your choices</h2>
          <p className="leading-7 text-slate-600">
            Form submissions may remain in the Formspree account according to its settings and
            retention practices. To ask about a message you sent or request that we delete a copy
            under our control, contact us at{" "}
            <a
              href="mailto:info@promepsolution.com"
              className="text-brand-burgundy underline"
            >
              info@promepsolution.com
            </a>
            . A request may be subject to applicable record-keeping requirements.
          </p>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-2xl">Cookies and external links</h2>
          <p className="leading-7 text-slate-600">
            This website does not currently include an analytics or advertising tracking
            integration in its application code. Links to third-party websites, including
            professional profiles and Formspree, are governed by those services&apos; own privacy
            practices.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-2xl">Contact</h2>
          <p className="leading-7 text-slate-600">
            Questions about this policy? Email{" "}
            <a
              href="mailto:info@promepsolution.com"
              className="text-brand-burgundy underline"
            >
              info@promepsolution.com
            </a>{" "}
            or use our <Link href="/contact" className="text-brand-burgundy underline">contact page</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}
