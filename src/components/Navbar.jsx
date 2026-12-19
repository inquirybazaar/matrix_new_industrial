"use client";

import { useState } from "react";
import { company, navLinks } from "@/data/home";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-surface"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5">
        <a href="#top" onClick={close} className="font-display text-2xl font-bold">
          {company.name}
        </a>

        <ul className="hidden items-center gap-7 font-medium lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-muted hover:text-ink">{link.label}</a>
            </li>
          ))}
          <li>
            <a href="#quote" className="inline-block rounded bg-signal px-4 py-2 font-semibold text-ink hover:brightness-95">
              Request a quote
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="rounded border border-line px-3 py-1.5 font-medium lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-2 lg:hidden">
          {[...navLinks, { href: "#quote", label: "Request a quote" }].map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={close} className="block py-3 font-medium">{link.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
