"use client";

import { useEffect, useRef, useState } from "react";

/* Replace these with your real details. */
const INFO = [
  {
    label: "Call us",
    value: "+91-8810540823",
    href: "tel:+91-8810540823",
    icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  },
//   {
//     label: "Email us",
//     value: "sales@yourcompany.com",
//     href: "mailto:sales@yourcompany.com",
//     icon: "M3 6h18v12H3zM3 7l9 6 9-6",
//   },
  {
    label: "Visit us",
    value: "I-237, Sec-3, Bawana Industrial Area, Delhi-110039, India",
    href: "https://www.google.com/maps/search/?api=1&query=I-237%2C+Sector+3%2C+Bawana+Industrial+Area%2C+Delhi+110039",
    icon: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  },
];

const INDUSTRIES = ["Hospitality", "Healthcare", "Corporate", "Manufacturing", "Other"];

const fieldClass =
  "w-full rounded-xl border border-[#1d5338]/25 bg-white px-4 py-3 text-base text-[#1f2a24] placeholder:text-[#1f2a24]/45 transition focus:border-[#1d5338] focus:outline-none focus:ring-2 focus:ring-[#1d5338]/20";

function Field({ label, id, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[#1d3a2c]">
        {label}
      </label>
      {children}
    </div>
  );
}

function InfoIcon({ d }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d={d} />
    </svg>
  );
}

export default function ContactUs() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const messageRef = useRef(null);

  // Prefill the message when arriving from a product's "Enquire now" button.
  useEffect(() => {
    const product = new URLSearchParams(window.location.search).get("product");
    if (product && messageRef.current) {
      messageRef.current.value = `I would like to enquire about ${product.slice(0, 80)}.`;
    }
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      // TODO: point this at your own endpoint (API route, Formspree, etc.)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-[#faf8f3] py-12 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-tl-[64px] rounded-br-[64px] rounded-tr-[20px] rounded-bl-[20px] bg-[#e3ecdf] lg:grid-cols-[2fr_3fr]">
          {/* Left: info panel */}
          <div className="relative overflow-hidden bg-[linear-gradient(180deg,#6f9b84_0%,#4f8366_100%)] p-8 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-32 -skew-x-[10deg] rounded-[1.6rem] bg-[linear-gradient(160deg,#fde0d8,#f7c3b6)] opacity-80"
            />

            <p className="flex items-center gap-4 text-sm font-bold uppercase tracking-[0.28em]">
              Contact us
              <span aria-hidden="true" className="h-[2px] w-12 bg-[#f0907f]" />
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Let&apos;s talk about your tissue needs.
            </h2>
            <p className="mt-3 max-w-sm text-base leading-6 text-white/90">
              Tell us what you need and we&apos;ll reply with pricing and a free sample pack within one working day.
            </p>

            <ul className="relative mt-8 space-y-5">
              {INFO.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="group flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/20 transition group-hover:bg-white/30">
                      <InfoIcon d={item.icon} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-base font-semibold leading-6">{item.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <form onSubmit={onSubmit} className="p-8 sm:p-10" noValidate={false}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" id="name">
                <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
              </Field>
              <Field label="Phone" id="phone">
                <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="Mobile Number" className={fieldClass} />
              </Field>
              <Field label="Email" id="email">
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="Email ID" className={fieldClass} />
              </Field>
              <Field label="Company" id="company">
                <input id="company" name="company" type="text" autoComplete="organization" placeholder="Company name" className={fieldClass} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Industry" id="industry">
                  <select id="industry" name="industry" defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Select your industry
                    </option>
                    {INDUSTRIES.map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Message" id="message">
                  <textarea ref={messageRef} id="message" name="message" rows={4} required placeholder="Products, quantities, delivery location..." className={`${fieldClass} resize-none`} />
                </Field>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#f4958a] py-1.5 pl-6 pr-1.5 text-base font-bold text-[#1d2b24] shadow-[0_0.4rem_0.8rem_-0.3rem_rgb(0_0_0/0.3)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? "Sending..." : "Send message"}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-0.5">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>

              <p role="status" aria-live="polite" className="text-sm font-medium">
                {status === "sent" && <span className="text-[#1d5338]">Thanks! We&apos;ll get back to you within one working day.</span>}
                {status === "error" && <span className="text-[#c0392b]">Something went wrong. Please try again or call us.</span>}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}