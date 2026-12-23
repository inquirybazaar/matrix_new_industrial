
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CtaButton from "@/components/CtaButton";
import Icon from "@/components/Icon";
import { navLinks } from "@/data/home";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-40 bg-cream/95 backdrop-blur"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          document.activeElement?.blur();
        }
      }}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-[3.5rem] w-full max-w-[72rem] items-center justify-between px-5 lg:px-[4.5rem]"
      >
        {/* LOGO */}
        <Link href="/" onClick={close} aria-label="Matrix Tissues home">
          <img
            src="/logo.webp"
            alt="Matrix Tissues"
            width={220}
            height={180}
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <ul className="hidden items-center gap-[2rem] text-[0.82rem] font-semibold lg:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href === "/products" &&
                pathname.startsWith("/products/")) ||
              link.children?.some(
                (child) =>
                  pathname === child.href ||
                  pathname.startsWith(child.href + "/")
              );

            return (
              <li
                key={link.href}
                className={link.children ? "group relative" : "relative"}
              >
                {/* ALL PARENT OPTIONS ARE CLICKABLE LINKS */}
                <Link
                  href={link.href}
                  aria-haspopup={link.children ? "true" : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-[0.3rem] py-[0.3rem] transition-colors ${
                    active
                      ? "border-b-[1.5px] border-forest text-forest"
                      : "text-ink hover:text-forest"
                  }`}
                >
                  {link.label}

                  {link.children && (
                    <Icon
                      name="chevron"
                      className="h-[0.85rem] w-[0.85rem] transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                      strokeWidth={2.4}
                    />
                  )}
                </Link>

                {/* DROPDOWN */}
                {link.children && (
                  <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="min-w-[13rem] rounded-xl border border-black/5 bg-white py-2 shadow-lg">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                            className="block whitespace-nowrap px-4 py-2 text-ink transition-colors hover:bg-cream hover:text-forest"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-[1.4rem] lg:flex">
          <button
            type="button"
            aria-label="Search"
            className="grid h-[1.8rem] w-[1.8rem] place-items-center rounded-full border border-black/5 bg-white shadow-[0_0.1rem_0.4rem_rgb(0_0_0/0.08)]"
          >
            <Icon
              name="search"
              className="h-[0.9rem] w-[0.9rem]"
              strokeWidth={2.2}
            />
          </button>

          <CtaButton
            href="/contact"
            className="!px-[1rem] !py-[0.5rem] !text-[0.75rem]"
          >
            Get a Quote
          </CtaButton>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="rounded-full border border-black/10 bg-white px-4 py-1.5 text-base font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <ul
          id="mobile-menu"
          className="border-t border-black/5 bg-cream px-5 py-2 lg:hidden"
        >
          {[
            ...navLinks,
            { href: "/contact#contact", label: "Get a Quote" },
          ].map((link) => (
            <li key={link.href}>
              {/* CLICKABLE PARENT LINK */}
              <Link
                href={link.href}
                onClick={close}
                className="block py-3 text-base font-semibold"
              >
                {link.label}
              </Link>

              {/* MOBILE SUBMENU */}
              {link.children && (
                <ul className="border-l border-black/10 pl-4">
                  {link.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={close}
                        className="block py-2 text-sm text-muted transition-colors hover:text-forest"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
