"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 4500;

/* One flat list. Add or remove reviews freely. */
const testimonials = [
  {
    quote: "Consistent quality, superior softness and excellent absorbency. Papyrus tissues have significantly enhanced the guest experience at our hotels.",
    name: "Amit Khanna",
    title: "General Manager",
    org: "The Regent Hotel, Delhi",
  },
  {
    quote: "Hygiene is non-negotiable for us. The tissues are soft, dependable and always delivered on schedule across our wards.",
    name: "Dr. Neha Sharma",
    title: "Medical Director",
    org: "CarePoint Hospital",
  },
  {
    quote: "Our offices run smoothly because supplies just arrive on time. The washroom range has raised the standard across all our floors.",
    name: "Karan Malhotra",
    title: "Facilities Head",
    org: "Nexa Business Park",
  },
  {
    quote: "Strong, absorbent wipes and rolls that hold up on the shop floor. Bulk deliveries have been consistent for over two years.",
    name: "Suresh Patel",
    title: "Plant Manager",
    org: "Patel Auto Components",
  },
  {
    quote: "Reliable supply, great product range and excellent service. Perfect for our corporate offices.",
    name: "Priya Mehta",
    title: "Admin Head",
    org: "KBD Tech Solutions",
  },
  {
    quote: "A complete tissue solution for our restaurants. Great quality, value for money and always on time.",
    name: "Chef Arjun Rao",
    title: "F&B Head",
    org: "Urban Plate Restaurants",
  },
  {
    quote: "Consistent quality and quick support. Our clinics never run short of supplies.",
    name: "Rohit Verma",
    title: "Procurement Head",
    org: "WellSpring Clinics",
  },
  {
    quote: "One vendor for every washroom need. Quality is steady and billing is simple.",
    name: "Vikram Singh",
    title: "Purchase Manager",
    org: "Orion Towers",
  },
  {
    quote: "Dependable bulk supply and sturdy products. Exactly what our plant needs.",
    name: "Meera Iyer",
    title: "Stores Head",
    org: "Southern Textiles",
  },
];

const CARD_STYLES = [
  {
    card: "bg-[#e3ecdf] rounded-tl-[48px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px]",
    quoteMark: "text-[#3f7552]",
    avatar: "bg-[#1d5338] text-white",
  },
  {
    card: "bg-[#fbc4bc] rounded-tr-[48px] rounded-bl-[48px] rounded-tl-[16px] rounded-br-[16px]",
    quoteMark: "text-white",
    avatar: "bg-[#1f4d37] text-white",
  },
  {
    card: "border-[1.5px] border-[#1f4d37] rounded-tl-[48px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px]",
    quoteMark: "text-[#1f4d37]",
    avatar: "bg-[#f4958a] text-white",
  },
];

const initials = (name) =>
  name
    .replace(/^(Dr|Chef)\.?\s+/i, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function QuoteMark({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 80" fill="currentColor" className={className}>
      <path d="M2 56C2 26 20 6 46 0v10C32 14 24 24 24 36ZM56 56C56 26 74 6 100 0v10C86 14 78 24 78 36Z" />
      <circle cx="24" cy="58" r="22" />
      <circle cx="78" cy="58" r="22" />
    </svg>
  );
}

function Stars({ className = "" }) {
  return (
    <div className={`flex gap-0.5 ${className}`} aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 1.8l3.1 6.6 7.2.9-5.3 4.9 1.4 7.1L12 17.7l-6.4 3.6 1.4-7.1L1.7 9.3l7.2-.9z" />
        </svg>
      ))}
    </div>
  );
}

function Arrow({ dir, onClick }) {
  const isNext = dir === "next";
  return (
    <button
      type="button"
      aria-label={isNext ? "Next testimonials" : "Previous testimonials"}
      onClick={onClick}
      className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full border-[1.5px] border-[#1f4d37] transition-colors duration-200 ${
        isNext ? "bg-[#1d5338] text-white hover:bg-[#164229]" : "text-[#1f4d37] hover:bg-[#1f4d37]/10"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d={isNext ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"} />
      </svg>
    </button>
  );
}

export default function Reviews() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return track?.clientWidth ?? 0;
    return track.children[1].offsetLeft - track.children[0].offsetLeft;
  }, []);

  // Always move to an exact card position (index * step) instead of scrollBy,
  // so sub-pixel drift can never leave a card half-cropped.
  const scrollByCard = useCallback(
    (dir) => {
      const track = trackRef.current;
      const step = getStep();
      if (!track || !step) return;
      const maxIndex = Math.round((track.scrollWidth - track.clientWidth) / step);
      const current = Math.round(track.scrollLeft / step);
      let target = current + dir;
      if (target > maxIndex) target = 0; // wrap forward
      if (target < 0) target = maxIndex; // wrap back
      track.scrollTo({ left: target === maxIndex ? track.scrollWidth : target * step, behavior: "smooth" });
    },
    [getStep]
  );

  // Progress bar follows manual scrolling too
  const [progress, setProgress] = useState(0);
  const onScroll = () => {
    const t = trackRef.current;
    const max = t.scrollWidth - t.clientWidth;
    setProgress(max > 0 ? t.scrollLeft / max : 0);
    const step = getStep();
    if (step) setActiveIndex(Math.round(t.scrollLeft / step));
  };

  // Auto scroll
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => scrollByCard(1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, scrollByCard]);

  return (
    <section id="testimonials" className="bg-[#faf8f3] py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header: title + rating on one line, arrows on the right */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <p className="flex items-center gap-4 text-sm font-bold uppercase tracking-[0.28em] text-[#1d5338]">
              What our partners say
              <span aria-hidden="true" className="hidden h-[2px] w-12 bg-[#f0907f] sm:block" />
            </p>
            <div className="flex items-center gap-3">
              <p className="text-3xl font-bold leading-none text-[#1d3a2c]">
                4.9<span className="text-xl font-semibold">/5</span>
              </p>
              <Stars className="text-[#f5a623]" />
              {/* <span className="hidden text-sm text-[#2d3b34] md:inline">Loved by businesses across India</span> */}
            </div>
          </div>
          <div className="flex gap-2">
            <Arrow dir="prev" onClick={() => scrollByCard(-1)} />
            <Arrow dir="next" onClick={() => scrollByCard(1)} />
          </div>
        </div>

        {/* Slider */}
        <div
          className="mt-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setTimeout(() => setPaused(false), 3000)}
        >
          <div
            ref={trackRef}
            onScroll={onScroll}
            role="region"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t, i) => {
              const s = CARD_STYLES[i % CARD_STYLES.length];
              return (
                <article
                  key={t.name}
                  className={`flex shrink-0 basis-full snap-start flex-col p-6 md:basis-[calc((100%-20px)/2)] lg:basis-[calc((100%-40px)/3)] ${s.card}`}
                >
                  <div className="flex items-center justify-between">
                    <QuoteMark className={`h-6 w-8 ${s.quoteMark}`} />
                    <Stars className="text-[#f5a623]" />
                  </div>
                  <p className="mt-3 flex-1 text-base leading-6 text-[#1f2a24]">{t.quote}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ${s.avatar}`}
                    >
                      {initials(t.name)}
                    </span>
                    <div>
                      <p className="text-base font-bold leading-5 text-[#1d2b24]">{t.name}</p>
                      <p className="text-sm leading-5 text-[#2d3b34]">
                        {t.title}, {t.org}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Progress bar */}
          <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-[#1d5338]/15" aria-hidden="true">
            <div
              className="h-full w-1/4 rounded-full bg-[#1d5338] transition-transform duration-200"
              style={{ transform: `translateX(${progress * 300}%)` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}