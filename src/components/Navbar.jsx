"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Figtree } from "next/font/google";
import CtaButton from "@/components/CtaButton";
import Icon from "@/components/Icon";
import { navLinks } from "@/data/home";

const figtree = Figtree({ subsets: ["latin"] });

const WHATSAPP_NUMBER = "+918810540823";

function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);

  const categories = navLinks.find((l) => l.href === "/products")?.children ?? [];

  // close the categories menu on page change, outside click or Escape
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (!menu) return;
    const outside = (e) => !menuRef.current.contains(e.target) && setMenu(false);
    const escape = (e) => e.key === "Escape" && setMenu(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  const search = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <div className={`${figtree.className} relative z-30 hidden bg-[#d41420] text-white lg:block`}>
      <div className="mx-auto flex h-[68px] max-w-[1398px] items-center gap-8 px-4">
        <div ref={menuRef} className="relative shrink-0">
          <button
            type="button"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
            className="flex items-center gap-[10px] py-2 text-[17px] font-bold"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M2 4h16M2 10h16M2 16h16" />
            </svg>
            Browse categories
          </button>

          {menu && (
            <ul className="absolute left-0 top-full z-50 mt-2 min-w-[15rem] rounded-xl border border-black/5 bg-white py-2 text-[#1c1a1a] shadow-lg">
              {[...categories, { href: "/products", label: "All products" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setMenu(false)} className="block whitespace-nowrap px-4 py-2 text-[15px] font-semibold hover:bg-[#fdf6e5]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form role="search" onSubmit={search} className="flex h-[53px] w-full max-w-[697px] overflow-hidden rounded-full bg-white focus-within:ring-2 focus-within:ring-[#ffb225]">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
            placeholder="Try kitchen towel or 33 cm"
            className="min-w-0 flex-1 bg-transparent px-[22px] text-[17px] text-[#1c1a1a] outline-none placeholder:text-[#77716e]"
          />
          <button type="submit" className="flex w-[138px] shrink-0 items-center justify-center gap-[10px] bg-[#ffb225] text-[17px] font-bold text-[#1c1a1a] transition hover:brightness-105">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="6.5" />
              <path d="m13.5 13.5 4.5 4.5" />
            </svg>
            Search
          </button>
        </form>

      <a
  href={`https://wa.me/${WHATSAPP_NUMBER}`}
  target="_blank"
  rel="noopener noreferrer"
  className="ml-auto inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-[16px] font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#1ebe5d] hover:shadow-md active:scale-[0.98]"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.52 3.48A11.87 11.87 0 0 0 12.07 0C5.5 0 .15 5.34.15 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.78 1.47h.01c6.57 0 11.92-5.35 11.93-11.92a11.85 11.85 0 0 0-3.48-8.42ZM12.07 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.85 9.85 0 0 1-1.52-5.26c0-5.48 4.46-9.94 9.93-9.94a9.88 9.88 0 0 1 7.04 2.92 9.87 9.87 0 0 1 2.91 7.03c0 5.48-4.46 9.94-9.94 9.94Zm5.45-7.44c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/>
  </svg>
  WhatsApp us
</a>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const pathname = usePathname();

  return (
    <>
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

    <SearchBar />
    </>
  );
}