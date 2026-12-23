"use client";

import { useState } from "react";
import Logo from "./Logo";

const BRAND = "Papyrus";

const columns = [
  {
    title: "Products",
    links: [
      { label: "Facial Tissues", href: "/products/facial" },
      { label: "Kitchen Towels", href: "/products/kitchen" },
      { label: "Napkins", href: "/products/napkins" },
      { label: "Specialty Tissues", href: "/products" },
      { label: "Bulk Supply", href: "/products" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Industries", href: "/#industries" },
      { label: "FAQ", href: "/#faq" },
      { label: "Careers", href: "#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const contacts = [
  {
    type: "pin",
    text: "I-237, Sec-3, Bawana Industrial Area, Delhi-110039, India",
  },
  {
    type: "phone",
    text: "+91-8810540823",
    href: "tel:+91-8810540823",
  },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/Matrix.Tissues/",
    type: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/papyrusbymatrixtissues/",
    type: "instagram",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@papyrusbymatrixtissues",
    type: "youtube",
  },
];

const legal = [
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Terms of Service", href: "#terms" },
];

function Svg({ children, className = "", fill = "none" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

function Icon({ type, className }) {
  switch (type) {
    case "pin":
      return (
        <Svg className={className}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </Svg>
      );

    case "phone":
      return (
        <Svg className={className}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </Svg>
      );

    case "mail":
      return (
        <Svg className={className}>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </Svg>
      );

    case "facebook":
      return (
        <Svg className={className}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </Svg>
      );

    case "instagram":
      return (
        <Svg className={className}>
          <rect width="20" height="20" x="2" y="2" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <path d="M17.5 6.5h.01" />
        </Svg>
      );

    case "linkedin":
      return (
        <Svg className={className}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </Svg>
      );

    case "youtube":
      return (
        <Svg className={className}>
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" />
        </Svg>
      );

    default:
      return (
        <Svg className={className}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </Svg>
      );
  }
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#f7f4ef] pt-[24px]"
    >
      <div className="relative overflow-hidden rounded-t-[40px] bg-[#f56a66] text-white lg:rounded-t-[64px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-[120px] -top-[160px] h-[420px] w-[420px] rounded-full bg-white/[0.05]" />
          <div className="absolute -bottom-[200px] -left-[140px] h-[460px] w-[460px] rounded-full bg-white/[0.05]" />
          <div className="absolute bottom-[60px] right-[18%] hidden h-[150px] w-[220px] rounded-[0_100%_0_100%] bg-white/[0.04] lg:block" />
        </div>

        <div className="relative w-full px-8 pb-[28px] pt-[56px] lg:pt-[80px]">
          <div className="grid gap-[48px] lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.3fr] lg:gap-[56px]">

            {/* Brand */}
            <div className="h-[250px] rounded-[24px] bg-white/30 p-[24px] pl-12 backdrop-blur-lg">
              <Logo />

              <p className="mt-[20px] max-w-[340px] text-[17px] leading-[27px] text-white/80">
                High-quality tissue products for homes, offices, hotels,
                restaurants and industry, delivered with care.
              </p>
            </div>

            {/* Navigation Columns */}
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-[14px] font-extrabold uppercase tracking-[0.28em] text-white">
                  {col.title}
                </h3>

                <span
                  aria-hidden="true"
                  className="mt-[12px] block h-[2px] w-[40px] bg-[#f4958a]"
                />

                <ul className="mt-[22px] flex flex-col gap-[14px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-block text-[17px] font-semibold leading-[24px] text-white/80 transition-all duration-200 hover:translate-x-[4px] hover:text-white focus-visible:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Contact */}
            <div>
              <h3 className="text-[14px] font-extrabold uppercase tracking-[0.28em] text-white">
                Get in touch
              </h3>

              <span
                aria-hidden="true"
                className="mt-[12px] block h-[2px] w-[40px] bg-[#f4958a]"
              />

              <ul className="mt-[22px] flex flex-col gap-[18px]">
                {contacts.map((c) => {
                  const body = (
                    <>
                      <span
                        aria-hidden="true"
                        className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-full bg-white/10 text-[#cfe0c8]"
                      >
                        <Icon
                          type={c.type}
                          className="h-[19px] w-[19px]"
                        />
                      </span>

                      <span className="pt-[7px] text-[17px] font-semibold leading-[24px] text-white/80">
                        {c.text}
                      </span>
                    </>
                  );

                  return (
                    <li key={c.text}>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="flex items-start gap-[14px] transition-colors duration-200 hover:[&_span:last-child]:text-white"
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-start gap-[14px]">
                          {body}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Social Media */}
              <ul
                aria-label="Social media"
                className="mt-[28px] flex gap-[12px]"
              >
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid h-[44px] w-[44px] place-items-center rounded-full border border-white/30 text-white transition-colors duration-200 hover:border-[#f4958a] hover:bg-[#f4958a] hover:text-[#0e4d32] focus-visible:border-[#f4958a] focus-visible:bg-[#f4958a] focus-visible:text-[#0e4d32]"
                    >
                      <Icon
                        type={s.type}
                        className="h-[20px] w-[20px]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-[56px] flex flex-col gap-[14px] border-t border-white/20 pt-[24px] text-[15px] text-white/70 lg:mt-[64px] lg:flex-row lg:items-center lg:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {BRAND}. All rights reserved.
            </p>

            <ul className="flex flex-wrap gap-x-[28px] gap-y-[8px]">
              {legal.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-semibold transition-colors duration-200 hover:text-white focus-visible:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
