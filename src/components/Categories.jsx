
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Icon from "@/components/Icon";
import { categories } from "@/data/home";

const PER_PAGE = 3;
const AUTOPLAY_MS = 4000;

const tones = {
  green: "bg-[linear-gradient(160deg,#dcead7,#b9d3b3)] text-forest",
  pink: "bg-[linear-gradient(160deg,#fde0d8,#f7c3b6)] text-ink",
};

export default function Categories() {
  const sliderRef = useRef(null);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  // Create fixed groups of exactly 3 categories.
  const slides = Array.from(
    { length: Math.ceil(categories.length / PER_PAGE) },
    (_, index) =>
      categories.slice(
        index * PER_PAGE,
        index * PER_PAGE + PER_PAGE
      )
  );

  const pages = slides.length;

  // Navigate using the actual slider viewport width.
  const goTo = useCallback((target) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const next = (target + pages) % pages;

    slider.scrollTo({
      left: next * slider.clientWidth,
      behavior: "smooth",
    });

    setPage(next);
  }, [pages]);

  const prev = () => goTo(page - 1);
  const next = () => goTo(page + 1);

  // Keep pagination synchronized with manual scrolling.
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let animationFrame;

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        if (!slider.clientWidth) return;

        const current = Math.round(
          slider.scrollLeft / slider.clientWidth
        );

        setPage(Math.max(0, Math.min(pages - 1, current)));
      });
    };

    slider.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      slider.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, [pages]);

  // Autoplay on desktop.
  useEffect(() => {
    if (pages <= 1 || paused) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(min-width: 1024px)").matches
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      goTo(page + 1);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [page, paused, pages, goTo]);

  // Re-align current slide after resizing the browser.
  useEffect(() => {
    const handleResize = () => {
      const slider = sliderRef.current;
      if (!slider) return;

      slider.scrollTo({
        left: page * slider.clientWidth,
        behavior: "instant",
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [page]);

  // Reusable category card.
  const CategoryCard = ({ category }) => (
    <a
      href={`/products/${category.id}`}
      className={`group relative block h-[13rem] w-full overflow-hidden
        rounded-[1.8rem]
        shadow-[0_0.6rem_1rem_-0.5rem_rgb(60_80_60/0.35)]
        transition-transform duration-300 hover:-translate-y-1
        lg:h-[15rem]
        ${tones[category.tone]}`}
    >
      <img
        src={category.image}
        alt={category.name.join(" ")}
        loading="lazy"
        draggable="false"
        className="absolute inset-0 h-full w-full object-cover object-center
          transition-transform duration-500
          group-hover:scale-105"
      />

      {/* Bottom gradient */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-[35%]
          bg-gradient-to-t from-black/65 via-black/25 to-transparent"
      />

      {/* Category title */}
      <span
        className="absolute inset-x-0 bottom-0 z-20 flex
          items-center justify-center gap-[0.45rem]
          px-3 pb-[1rem] text-center text-[0.8rem]
          font-bold leading-tight text-white"
      >
        <Icon
          name={category.icon}
          className="h-[1.15rem] w-[1.15rem] shrink-0"
          strokeWidth={1.6}
        />

        <span>{category.name.join(" ")}</span>
      </span>
    </a>
  );

  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#e3ecdf] "
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setPaused(false);
        }
      }}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[4rem]
          bottom-[1rem] h-[7rem] w-[12rem]
          rounded-full bg-mint/60 blur-2xl"
      />

      <div
        className="relative mx-auto grid w-full max-w-full
          items-center gap-6 px-5 py-[2.5rem]
          lg:grid-cols-[15.5rem_minmax(0,1fr)]
          lg:gap-0 lg:px-0 lg:py-[3rem]"
      >

        {/* LEFT HEADING */}
        <div className="relative z-10 lg:pl-[3rem]">
          <p
            className="flex items-center gap-[0.55rem]
              text-[0.65rem] font-bold uppercase tracking-[0.18em]"
          >
            <span
              aria-hidden="true"
              className="h-px w-[1.4rem] bg-coral"
            />
            Explore Our Range
          </p>

          <h2
            className="mt-[0.6rem] text-[2.6rem]
              font-bold leading-[1.08] tracking-tight"
          >
            Product
            <br />
            Categories
          </h2>

          <p
            className="mt-[0.7rem] max-w-[11rem]
              text-[0.7rem] font-medium
              leading-[1rem] text-muted"
          >
            A complete range of tissue solutions for every need.
          </p>

          <a
            href="#featured"
            aria-label="View all categories"
            className="mt-[0.9rem] grid h-[2.1rem] w-[2.1rem]
              place-items-center rounded-full bg-white
              shadow-[0_0.2rem_0.6rem_rgb(0_0_0/0.15)]
              transition hover:-translate-y-0.5"
          >
            <Icon
              name="arrowRight"
              className="h-[0.8rem] w-[0.8rem]"
              strokeWidth={2.2}
            />
          </a>
        </div>

        {/* RIGHT SLIDER */}
        <div className="relative min-w-0 lg:pl-[1rem] lg:pr-[3.5rem]">

          {/* DESKTOP: GROUPED 3-CARD SLIDER */}
          <div
            ref={sliderRef}
            className="hidden overflow-x-auto snap-x snap-mandatory
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden lg:block"
          >
            <div className="flex">

              {slides.map((slide, slideIndex) => (
                <div
                  key={`slide-${slideIndex}`}
                  className="grid min-w-full shrink-0
                    snap-start grid-cols-3 gap-[1rem]
                    px-[0.5rem] pb-8 pt-5"
                >
                  {slide.map((category) => (
                    <div key={category.id} className="min-w-0">
                      <CategoryCard category={category} />
                    </div>
                  ))}
                </div>
              ))}

            </div>
          </div>

          {/* MOBILE / TABLET: HORIZONTAL CATEGORY SCROLL */}
          <div
            className="flex gap-[0.75rem] overflow-x-auto
              snap-x snap-mandatory pb-8 pt-5
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden lg:hidden"
          >
            {categories.map((category) => (
              <div
                key={category.id}
                className="w-[11.5rem] shrink-0 snap-start
                  sm:w-[13rem]"
              >
                <CategoryCard category={category} />
              </div>
            ))}
          </div>

          {/* LEFT NAVIGATION BUTTON */}
          {/* {pages > 1 && (
            <button
              type="button"
              aria-label="Previous categories"
              onClick={prev}
              className="absolute left-0 top-[43%] z-30
                hidden h-[2.8rem] w-[2.8rem]
                -translate-y-1/2 place-items-center
                rounded-full border border-white/70
                bg-white text-ink
                shadow-[0_0.3rem_1rem_rgb(0_0_0/0.15)]
                transition-all duration-300
                hover:scale-110 hover:bg-forest
                hover:text-white lg:grid"
            >
              <Icon
                name="arrowRight"
                className="h-[1rem] w-[1rem] rotate-180"
                strokeWidth={2.2}
              />
            </button>
          )} */}

          {/* RIGHT NAVIGATION BUTTON */}
          {pages > 1 && (
            <button
              type="button"
              aria-label="Next categories"
              onClick={next}
              className="absolute right-0 top-[43%] z-30
                hidden h-[2.8rem] w-[2.8rem]
                -translate-y-1/2 place-items-center
                rounded-full border border-white/70
                bg-white text-ink
                shadow-[0_0.3rem_1rem_rgb(0_0_0/0.15)]
                transition-all duration-300
                hover:scale-110 hover:bg-forest
                hover:text-white lg:grid mr-4"
            >
              <Icon
                name="arrowRight"
                className="h-[1rem] w-[1rem]"
                strokeWidth={2.2}
              />
            </button>
          )}

          {/* PAGINATION */}
          {pages > 1 && (
            <div
              className="hidden items-center justify-center
                gap-[0.4rem] lg:flex"
            >
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to set ${index + 1}`}
                  aria-current={page === index ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={`h-[0.4rem] rounded-full
                    bg-forest transition-all duration-300
                    ${
                      page === index
                        ? "w-[1.4rem] opacity-100"
                        : "w-[0.4rem] opacity-30"
                    }`}
                />
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
