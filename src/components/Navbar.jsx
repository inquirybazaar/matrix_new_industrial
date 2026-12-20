"use client";

import { useState } from "react";
import CtaButton from "@/components/CtaButton";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import { navLinks } from "@/data/home";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 bg-cream/95 backdrop-blur" onKeyDown={(e) => e.key === "Escape" && close()}>
      <nav aria-label="Main" className="mx-auto flex h-[3.1rem] w-full max-w-[64rem] items-center justify-between px-5 lg:px-[4.5rem]">
        <a href="#top" onClick={close} aria-label="Matrix Tissues home"><Logo /></a>

        <ul className="hidden items-center gap-[1.9rem] text-[0.62rem] font-semibold lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`inline-flex items-center gap-[0.2rem] py-[0.25rem] ${link.active ? "border-b-[1.5px] border-forest text-forest" : "text-ink hover:text-forest"}`}
              >
                {link.label}
                {link.dropdown && <Icon name="chevron" className="h-[0.7rem] w-[0.7rem]" strokeWidth={2.4} />}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-[1.4rem] lg:flex">
          <button type="button" aria-label="Search" className="grid h-[1.5rem] w-[1.5rem] place-items-center rounded-full border border-black/5 bg-white shadow-[0_0.1rem_0.4rem_rgb(0_0_0/0.08)]">
            <Icon name="search" className="h-[0.7rem] w-[0.7rem]" strokeWidth={2.2} />
          </button>
          <CtaButton href="#contact" className="!px-[0.85rem] !py-[0.42rem] !text-[0.58rem]">Get a Quote</CtaButton>
        </div>

        <button
          type="button"
          className="rounded-full border border-black/10 bg-white px-4 py-1.5 text-sm font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-black/5 bg-cream px-5 py-2 lg:hidden">
          {[...navLinks, { href: "#contact", label: "Get a Quote" }].map((link) => (
            <li key={link.label}>
              <a href={link.href} onClick={close} className="block py-3 text-sm font-semibold">{link.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
