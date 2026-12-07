"use client";

import { useRef, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import PageHero from "@/components/layout/PageHero";
import { contactPhone, contactPhoneDisplay } from "@/lib/site";

export default function ContactForm() {
  const [state, handleSubmit, reset] = useForm("xnpdkbvr");
  const [replyTo, setReplyTo] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function resetForm() {
    formRef.current?.reset();
    setReplyTo("");
    reset();
  }

  return (
    <main>
      <PageHero
        title="Let’s talk about your project."
        intro="Have a question or need a reliable estimate? Our team is ready to help."
      />
      <section className="container-wide contact-page-grid grid gap-14 py-24 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="eyebrow mb-5">Get in touch</div>
          <h2 className="text-4xl leading-tight">Good projects start with a conversation.</h2>
          <p className="mt-6 text-slate-600">
            Tell us a little about your project and an estimator will get back to you shortly.
          </p>
          <div className="mt-10 space-y-5 text-sm">
            <a className="block" href={`tel:${contactPhone}`}>
              <strong className="block text-brand-burgundy">Call us</strong>{contactPhoneDisplay}
            </a>
            <a className="block" href="mailto:info@promepsolution.com">
              <strong className="block text-brand-burgundy">Email us</strong>info@promepsolution.com
            </a>
            <div>
              <strong className="block text-brand-burgundy">Visit us</strong>80 Broad Street, 5th Floor,
              New York, NY 10004
            </div>
          </div>
        </div>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="contact-form space-y-5 border border-slate-200 p-7 shadow-soft md:p-10"
        >
          <input type="hidden" name="_subject" value="New project inquiry - Pro MEP Solution" />
          <input type="hidden" name="_replyto" value={replyTo} />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold">
                Name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  className="mt-2 w-full border border-slate-200 px-4 py-3 font-normal outline-none focus:border-brand-gold"
                />
              </label>
              <ValidationError field="name" prefix="Name" errors={state.errors} className="text-sm text-red-700" />
            </div>
            <div>
              <label className="text-sm font-semibold">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  maxLength={254}
                  value={replyTo}
                  onChange={(event) => setReplyTo(event.target.value)}
                  className="mt-2 w-full border border-slate-200 px-4 py-3 font-normal outline-none focus:border-brand-gold"
                />
              </label>
              <ValidationError field="email" prefix="Email" errors={state.errors} className="text-sm text-red-700" />
            </div>
          </div>
          <label className="block text-sm font-semibold">
            Phone
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              maxLength={40}
              className="mt-2 w-full border border-slate-200 px-4 py-3 font-normal outline-none focus:border-brand-gold"
            />
          </label>
          <div>
            <label className="block text-sm font-semibold">
              Tell us about your project
              <textarea
                required
                name="message"
                rows={5}
                maxLength={5000}
                className="mt-2 w-full border border-slate-200 px-4 py-3 font-normal outline-none focus:border-brand-gold"
              />
            </label>
            <ValidationError
              field="message"
              prefix="Project details"
              errors={state.errors}
              className="text-sm text-red-700"
            />
          </div>
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {state.succeeded && (
            <p role="status" className="text-sm text-green-700">
              Thank you. Your message has been sent successfully.
              <button type="button" className="ml-2 underline" onClick={resetForm}>
                Send another message
              </button>
            </p>
          )}
          {!state.succeeded && (
            <button
              type="submit"
              disabled={state.submitting}
              className="contact-submit bg-brand-burgundy px-7 py-4 text-sm font-bold text-white hover:bg-brand-gold hover:text-brand-ink disabled:cursor-wait disabled:opacity-70"
            >
              {state.submitting ? "SENDING…" : "SEND MESSAGE →"}
            </button>
          )}
          {state.errors?.getFormErrors().map((error, index) => (
            <p role="alert" key={`${error.code}-${index}`} className="text-sm text-red-700">
              {error.message}
            </p>
          ))}
          <p className="text-xs leading-5 text-slate-500">
            Your details are used to respond to your inquiry. Form submissions are processed by{" "}
            <a
              href="https://formspree.io/legal/privacy"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Formspree
            </a>
            . See our <a href="/privacy-policy" className="underline">Privacy Policy</a>.
          </p>
        </form>
      </section>
    </main>
  );
}
