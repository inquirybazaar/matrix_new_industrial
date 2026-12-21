"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { categories } from "@/data/home";

const tones = {
  green: "bg-[linear-gradient(160deg,#dcead7,#b9d3b3)] text-forest",
  pink: "bg-[linear-gradient(160deg,#fde0d8,#f7c3b6)] text-ink",
};

const PER_PAGE = 4;
const AUTOPLAY_MS = 4000; // time each slide stays before auto-advancing

export default function Categories() {
  const listRef = useRef(null);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false); // hover / focus / touch pauses autoplay
  const pages = Math.ceil(categories.length / PER_PAGE);

  // scroll distance of one full set (first card of set 2 minus first card of set 1)
  const getPageWidth = () => {
    const items = listRef.current?.children;
    if (!items || items.length <= PER_PAGE) return 0;
    return items[PER_PAGE].offsetLeft - items[0].offsetLeft;
  };

  const goTo = (p) => {
    const next = Math.max(0, Math.min(pages - 1, p));
    listRef.current?.scrollTo({
      left: next * getPageWidth(),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const onScroll = () => {
      const w = getPageWidth();
      if (w) setPage(Math.round(el.scrollLeft / w));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // AUTO SLIDER
  // One timer per slide. It restarts whenever `page` changes, so any manual
  // action (arrows, dots, drag/scroll) automatically gives a fresh full delay.
  // Skipped while paused, on mobile (native swipe) and for reduced-motion users.
  useEffect(() => {
    if (pages <= 1 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const id = setTimeout(() => goTo((page + 1) % pages), AUTOPLAY_MS); // loops back to first
    return () => clearTimeout(id);
  }, [page, paused, pages]);

  // MANUAL SLIDER (arrows wrap around like the autoplay does)
  const prev = () => goTo((page - 1 + pages) % pages);
  const next = () => goTo((page + 1) % pages);

  return (
    <section
      id="categories"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[4rem] bottom-[1rem] h-[7rem] w-[12rem] rounded-full bg-mint/60 blur-2xl"
      />

      <div className="relative mx-auto grid w-full max-w-full items-center gap-6 px-5 py-[2.5rem] lg:grid-cols-[15.5rem_minmax(0,1fr)_auto] lg:gap-0 lg:px-0 lg:py-[3rem]">
        {/* Heading */}
        <div className="lg:pl-[3rem]">
          <p className="flex items-center gap-[0.55rem] text-[0.55rem] font-bold uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-[1.4rem] bg-coral" />
            Explore Our Range
          </p>
          <h2 className="mt-[0.6rem] text-[1.6rem] font-extrabold leading-[1.08] tracking-tight">
            Product<br />Categories
          </h2>
          <p className="mt-[0.7rem] max-w-[11rem] text-[0.7rem] font-medium leading-[1rem] text-muted">
            A complete range of tissue solutions for every need.
          </p>
          <a
            href="#featured"
            aria-label="View all categories"
            className="mt-[0.9rem] grid h-[2.1rem] w-[2.1rem] place-items-center rounded-full bg-white shadow-[0_0.2rem_0.6rem_rgb(0_0_0/0.15)]"
          >
            <Icon name="arrowRight" className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.2} />
          </a>
        </div>

        {/*
          Cards: 4 per set on desktop, filling the available width.
          - Horizontal padding (1.5rem) is larger than the skew overhang of a
            13rem-tall card (~1.15rem), so the outer corners are never clipped.
          - Vertical padding leaves room for the hover lift and the shadow.
          - Card width = (content width - 3 gaps of 0.5rem) / 4, so the 4th
            card always fits fully.
          - The gap before each new set (3.5rem) is wider than the padding, so
            no sliver of the next set peeks in.
        */}
        <ul
          ref={listRef}
          className="-mx-5 flex snap-x snap-mandatory overflow-x-auto px-[1.5rem] pb-8 pt-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:ml-[0.75rem] lg:scroll-pl-[1.5rem] lg:px-[1.5rem]"
        >
          {categories.map((c, i) => {
            const startsNewSet = i > 0 && i % PER_PAGE === 0;
            return (
              <li
                key={c.id}
                className={`shrink-0 snap-start lg:w-[calc((100%-1.5rem)/4)] ${
                  i === 0 ? "" : startsNewSet ? "ml-[0.5rem] lg:ml-[3.5rem]" : "ml-[0.5rem]"
                }`}
              >
                <a
                  href="#featured"
                  className={`group relative block h-[13rem] w-[9.5rem] -skew-x-[10deg] rounded-[1.8rem] shadow-[0_0.6rem_1rem_-0.5rem_rgb(60_80_60/0.35)] transition-transform hover:-translate-y-1 lg:w-full ${tones[c.tone]}`}
                >
                  <span className="absolute inset-0 flex skew-x-[10deg] flex-col items-center px-[1rem] pb-[0.9rem] pt-[1.1rem]">
                    <span className="flex min-h-0 w-full flex-1 items-center justify-center">
                      <img
                        src={c.image}
                        alt={c.name.join(" ")}
                        className="max-h-full max-w-full object-contain drop-shadow-[0_0.5rem_0.4rem_rgb(0_0_0/0.15)]"
                      />
                    </span>

                    {/* LABEL: wraps instead of overflowing the card */}
                    <span className="mt-[0.5rem] flex w-full min-w-0 items-center gap-[0.45rem] text-[0.75rem] font-bold leading-[1.1]">
                      <Icon
                        name={c.icon}
                        className="h-[1.15rem] w-[1.15rem] shrink-0"
                        strokeWidth={1.4}
                      />
                      <span className="min-w-0">{c.name.join(" ")}</span>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}

          {/* Invisible placeholders so the last set is as wide as a full set.
              Without them the scroll area ends early and the last slide
              lands mid-way, cropping and mis-spacing the cards. */}
          {Array.from({
            length: (PER_PAGE - (categories.length % PER_PAGE)) % PER_PAGE,
          }).map((_, k) => (
            <li
              key={`spacer-${k}`}
              aria-hidden="true"
              className="pointer-events-none invisible ml-[0.5rem] shrink-0 lg:w-[calc((100%-1.5rem)/4)]"
            >
              <div className="h-[13rem] w-[9.5rem] lg:w-full" />
            </li>
          ))}
        </ul>

        {/* Slider controls on the right (only if more than 4 categories) */}
        {pages > 1 && (
          <div className="hidden flex-col items-center gap-3 pl-[1.2rem] pr-[1.5rem] lg:flex">
            <button
              type="button"
              aria-label="Previous categories"
              onClick={prev}
              className="grid h-[2rem] w-[2rem] place-items-center rounded-full bg-white shadow-[0_0.2rem_0.6rem_rgb(0_0_0/0.15)] transition"
            >
              <Icon name="arrowRight" className="h-[0.8rem] w-[0.8rem] rotate-180" strokeWidth={2.2} />
            </button>

            <div className="flex flex-col gap-[0.35rem]">
              {Array.from({ length: pages }).map((_, p) => (
                <button
                  key={p}
                  type="button"
                  aria-label={`Go to set ${p + 1}`}
                  onClick={() => goTo(p)}
                  className={`w-[0.4rem] rounded-full bg-forest transition-all ${
                    p === page ? "h-[1.2rem] opacity-100" : "h-[0.4rem] opacity-30"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next categories"
              onClick={next}
              className="grid h-[2rem] w-[2rem] place-items-center rounded-full bg-white shadow-[0_0.2rem_0.6rem_rgb(0_0_0/0.15)] transition"
            >
              <Icon name="arrowRight" className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.2} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}