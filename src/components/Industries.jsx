"use client";

import { useRef, useState } from "react";
import CtaButton from "@/components/CtaButton";
import Icon from "@/components/Icon";
import { industries } from "@/data/home";

const PER_PAGE = 4;

const tints = {
  peach: { bg: "#fbe3d8", fade: "251 227 216" },
  teal: { bg: "#cfe6e3", fade: "207 230 227" },
  sage: { bg: "#d8e6d8", fade: "216 230 216" },
};
const iconTone = { dining: "text-coral", office: "text-forest", hospital: "text-forest", retail: "text-coral", factory: "text-forest", school: "text-coral" };

// Every page shows a full set of 4 (the last page slides back so it is never short).
const items = industries.items;
const pageStarts = Array.from(
  { length: Math.ceil(items.length / PER_PAGE) },
  (_, p) => Math.max(0, Math.min(p * PER_PAGE, items.length - PER_PAGE))
);

function Arrow({ dir, ...props }) {
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? "Previous industries" : "Next industries"}
      className="grid h-[2rem] w-[2rem] place-items-center rounded-full bg-white text-forest shadow-[0_0.2rem_0.5rem_rgb(0_0_0/0.2)] transition hover:bg-coral hover:text-white disabled:pointer-events-none disabled:opacity-40"
      {...props}
    >
      <svg viewBox="0 0 24 24" className="h-[1rem] w-[1rem]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

function IndustryCard({ item }) {
  const t = tints[item.tint];
  return (
    <a
      href="#contact"
      className="group relative block h-[14rem] w-full -skew-x-[16deg] overflow-hidden rounded-[1.5rem] shadow-[0_0.5rem_0.9rem_-0.5rem_rgb(60_70_60/0.4)] lg:w-[9.6rem]"
      style={{ background: t.bg }}
    >
      <span className="absolute inset-0 skew-x-[16deg]">
        {/* IMAGE SLOT */}
        <img src={item.image} alt={item.name.join(" ")} className="absolute -inset-x-[2rem] top-0 h-[9.6rem] w-[calc(100%+4rem)] max-w-none object-cover transition-transform duration-500 group-hover:scale-105" />
        <span aria-hidden="true" className="absolute -inset-x-[2rem] top-[5.2rem] h-[4.8rem]" style={{ background: `linear-gradient(180deg, rgb(${t.fade} / 0), rgb(${t.fade} / 1))` }} />
        <span className="absolute inset-x-0 top-[7.8rem] flex justify-center">
          <span className="grid h-[2.6rem] w-[2.6rem] place-items-center rounded-full bg-white shadow-[0_0.2rem_0.5rem_rgb(0_0_0/0.2)]">
            <Icon name={item.icon} className={`h-[1.4rem] w-[1.4rem] ${iconTone[item.icon]}`} strokeWidth={1.5} />
          </span>
        </span>
        <span className="absolute inset-x-0 bottom-[0.9rem] text-center text-[0.7rem] font-bold leading-[0.9rem]">
          {item.name.map((l) => <span key={l} className="block">{l}</span>)}
        </span>
      </span>
    </a>
  );
}

export default function Industries() {
  const viewport = useRef(null);
  const [page, setPage] = useState(0);
  const pages = pageStarts.length;

  const goTo = (p) => {
    const vp = viewport.current;
    if (!vp) return;
    const next = Math.max(0, Math.min(pages - 1, p));
    vp.scrollTo({ left: next * vp.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const vp = viewport.current;
    if (vp) setPage(Math.round(vp.scrollLeft / vp.clientWidth));
  };

  return (
    <section id="industries" className="relative mt-[1.5rem] lg:h-[21rem]">
      <div className="mx-auto grid w-full max-w-[64rem] gap-8 px-5 py-12 lg:h-full lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-center lg:gap-0 lg:px-0 lg:py-[2rem]">
        <div className="lg:pl-[3rem]">
          <p className="flex items-center gap-[0.55rem] text-[0.58rem] font-bold uppercase tracking-[0.16em]">
            <span aria-hidden="true" className="h-px w-[1.4rem] bg-coral" />
            {industries.eyebrow}
          </p>
          <h2 className="mt-[1.3rem] text-[1.45rem] font-extrabold leading-[1.75rem] tracking-tight lg:ml-[1rem]">
            {industries.title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
          <p className="mt-[0.9rem] max-w-[13.5rem] text-[0.72rem] font-medium leading-[1.1rem] text-muted lg:ml-[1rem]">{industries.text}</p>
          <CtaButton href={industries.cta.href} className="mt-[1.3rem] lg:ml-[0.8rem] !text-[0.7rem]">{industries.cta.label}</CtaButton>
        </div>

        <div className="min-w-0">
          {/* Each page = exactly one viewport wide, so the next page never peeks in */}
          <div
            ref={viewport}
            onScroll={onScroll}
            className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {pageStarts.map((start, p) => (
              <div
                key={p}
                className="grid w-full shrink-0 snap-start grid-cols-2 gap-x-[0.9rem] gap-y-[1.2rem] px-5 py-3 lg:flex lg:justify-center lg:gap-[0.5rem] lg:px-[2.4rem]"
              >
                {items.slice(start, start + PER_PAGE).map((item) => (
                  <IndustryCard key={`${p}-${item.image}`} item={item} />
                ))}
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-[0.4rem] flex items-center justify-center gap-[0.9rem] lg:justify-end lg:pr-[2.4rem]">
            <Arrow dir="prev" onClick={() => goTo(page - 1)} disabled={page === 0} />
            <div className="flex gap-[0.4rem]" role="tablist" aria-label="Industry pages">
              {pageStarts.map((_, p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={p === page}
                  aria-label={`Page ${p + 1}`}
                  onClick={() => goTo(p)}
                  className={`h-[0.5rem] rounded-full transition-all ${p === page ? "w-[1.4rem] bg-coral" : "w-[0.5rem] bg-coral/30"}`}
                />
              ))}
            </div>
            <Arrow dir="next" onClick={() => goTo(page + 1)} disabled={page === pages - 1} />
          </div>
        </div>
      </div>
    </section>
  );
}