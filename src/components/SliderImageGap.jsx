"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"] });

// Fill in `details`, `thumb` and `href` for each pack size.
const PACKS = [50, 70, 100, 180, 200].map((pulls) => ({
  pulls,
  title: `Papyrus face tissue, ${pulls} pulls`,
  details: "",
  thumb: "/tissue-thumb.webp",
  href: "/products/face-tissue",
}));
Object.assign(PACKS[2], {
  title: "Papyrus Vintage face tissue, 100 pulls",
  details: "2 ply, 17×20 / 20×20 cm sheets, 50 boxes in a carton",
});

// Everything above the front edge of the slot. The tissue disappears below it.
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (x) => x * x * (3 - 2 * x);

export default function SlideImageGap() {
  const [active, setActive] = useState(2);
  const wrap = useRef(null);
  const box = useRef(null);
  const tissue = useRef(null);
  const text = useRef(null);
  const pack = PACKS[active];

  // Scroll-driven transition
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const draw = () => {
      raf = 0;

      if (!wrap.current || !box.current || !tissue.current || !text.current)
        return;

      const rect = wrap.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.6;

      const p = motion.matches
        ? 1
        : clamp((start - rect.top) / (start + rect.height - vh));

      // 1) box lands  2) tissue is pulled out of the slot
      const drop = ease(clamp(p / 0.35));
      const pull = ease(clamp((p - 0.4) / 0.5));
      const open = ease(clamp(pull / 0.8)); // tissue fans out as it rises
      const stretch = Math.sin(pull * Math.PI) * 0.12; // tug, then settle

      box.current.style.transform = `translateY(${(drop - 1) * 100}vh)`;
      tissue.current.style.transform = `translateY(${(1 - pull) * 72}%) scale(${0.35 + 0.65 * open}, ${1 + stretch})`;

      // Text blocks: slide in from the left, one after another
      Array.from(text.current.children).forEach((line, i) => {
        const t = ease(clamp((p - 0.4 - i * 0.1) / 0.2));
        line.style.opacity = t;
        line.style.transform = `translateX(${(t - 1) * 60}px)`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    draw();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Number click: push the tissue back into the box, then pull it out again
  const replay = () => {
    const el = tissue.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.getAnimations().forEach((a) => a.cancel());
    const current = el.style.transform;

    el.animate(
      [
        { transform: current, easing: "ease-in" },
        { transform: "translateY(72%) scale(0.35, 1)", offset: 0.3, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        { transform: "translateY(-3%) scale(0.97, 1.1)", offset: 0.75, easing: "ease-in-out" },
        { transform: current },
      ],
      { duration: 1100 },
    );
  };

  return (
    <section
      ref={wrap}
      className={`${figtree.className} relative h-[220vh] bg-[#ffc2d4] text-[#1c1a1a] motion-reduce:h-auto`}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden motion-reduce:static">
        <div className="mx-auto grid w-full max-w-[1352px] items-center gap-4 px-4 pt-16 lg:grid-cols-[minmax(0,640fr)_minmax(0,583fr)] lg:gap-x-[97px]">
          {/* BOX + TISSUE */}
          <div className="mx-auto w-[min(90vw,40rem,55vh)] pt-[10%] lg:w-full lg:max-w-[min(40rem,115vh)]">
            <div ref={box} className="relative aspect-[2/1]" style={{ transform: "translateY(-100vh)" }}>
              <div className="absolute left-[21%] top-[9%] h-[8.5%] w-[58%] rounded-full bg-[#e00202]" />

              <img
                src="/base_box-tissue_1.webp"
                alt="Papyrus Grand multi purpose tissue box"
                className="pointer-events-none block h-auto w-full"
              />

              {/* Tissue: clipped inside the red slot, so a thin red lip stays in front */}
              <div
                className="pointer-events-none absolute inset-x-0 -top-full bottom-[84.5%]"
                style={{
                  clipPath: `polygon(
                    0% 0%, 100% 0%, 100% 91.77%,
                    78% 97.4%, 77.4% 99.22%, 76% 100%,
                    24% 100%, 22.6% 99.22%, 22% 97.4%,
                    0% 91.77%
                  )`,
                }}
              >
                <div className="absolute inset-x-0 top-[86.58%] aspect-[2/1]">
                  <div className="absolute left-[19%] top-[-38%] h-[62%] w-[62%]">
                    <div
                      ref={tissue}
                      className="relative h-full w-full origin-bottom will-change-transform"
                      style={{ transform: "translateY(72%) scale(0.35, 1)" }}
                    >
                      <img src="https://i.ibb.co/ddndct8/tissue-fr.png" alt="tissue" className="block h-auto w-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        {/* TEXT */}
        <div ref={text}>
          <h2 className="text-[clamp(1.5rem,min(3.2vw,6.5vh),2.875rem)] font-extrabold leading-[1.22]">
            Go on, pull one out
          </h2>

          <p aria-live="polite">
            <span className="mt-[min(14px,1.5vh)] block text-[min(34vw,26vh,15.6rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-[#d41420]">
              {pack.pulls}
            </span>
            <span className="mt-[3px] block text-[clamp(1.1rem,3.9vh,1.75rem)] font-bold leading-[1.3]">
              pulls in every box
            </span>
          </p>

          <div role="group" aria-label="Pulls per box" className="mt-[min(23px,2.5vh)] flex flex-wrap gap-[11px]">
            {PACKS.map((item, i) => (
              <button
                key={item.pulls}
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  replay();
                }}
                className={`h-[min(52px,7vh)] min-w-[58px] rounded-full px-4 text-[16px] sm:min-w-[68px] sm:text-[19px] font-bold transition-colors ${
                  i === active ? "bg-[#1c1a1a] text-white" : "bg-white hover:bg-white/70"
                }`}
              >
                {item.pulls}
              </button>
            ))}
          </div>

          <div className="mt-[min(25px,2.5vh)] flex items-center gap-[20px]">
            <img src="/images/cat-facialbg_.webp" alt="" className="h-[72px] w-[72px] sm:h-[min(100px,12vh)] sm:w-[min(100px,12vh)] shrink-0 rounded-[16px] object-cover" />
            <div>
              <Link href={pack.href} className="text-[19px] font-bold underline underline-offset-4 sm:text-[23px]">
                {pack.title}
              </Link>
              {pack.details && <p className="mt-1 text-[16px] sm:text-[19px]">{pack.details}</p>}
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}