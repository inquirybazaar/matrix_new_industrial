"use client";

import { useEffect, useRef } from "react";

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (x) => x * x * (3 - 2 * x);

export default function SlideImageGap() {
  const wrap = useRef(null);
  const box = useRef(null);
  const tissue = useRef(null);
  const text = useRef(null);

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

      // Text lines: slide in from the left, one after another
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

  return (
    <div ref={wrap} className="relative h-[220vh] motion-reduce:h-screen">
      <div
        className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/u_bg_.webp')" }}
      >
        {/* Optional overlay for better visual balance */}
        <div className="pointer-events-none absolute inset-0 bg-white/10" />

        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center justify-center px-6 md:flex-row md:gap-2 pt-16">
{/* Left side text */}
<div ref={text} className="text-center md:flex-1 md:text-left">
  <p
    className="text-sm font-bold uppercase tracking-[0.25em] text-neutral-500 lg:text-base"
    style={{ opacity: 0 }}
  >
    Papyrus Facial Tissue
  </p>
 <h2
  className="mt-3 text-4xl font-black leading-[1.05] tracking-tight text-[#e00202] lg:text-5xl xl:text-6xl"
  style={{ opacity: 0 }}
>
  Hey beautiful,
</h2>
<p
  className="mt-4 text-xl font-semibold text-neutral-800 lg:text-3xl"
  style={{ opacity: 0 }}
>
  be gentle with that glow.
</p>
</div>

          <div className="w-[min(90vw,40rem,90vh)] shrink-0 pt-[10%] md:w-[min(55vw,40rem,115vh)] md:pt-[5%] lg:pt-18">
            <div
              ref={box}
              className="relative aspect-[2/1]"
              style={{ transform: "translateY(-100vh)" }}
            >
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
                      <img
                        src="https://i.ibb.co/ddndct8/tissue-fr.png"
                        alt="tissue"
                        className="block h-auto w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}