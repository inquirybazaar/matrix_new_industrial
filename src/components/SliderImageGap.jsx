"use client";

import Image from "next/image";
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

      const drop = ease(clamp(p / 0.4));
      const pull = ease(clamp((p - 0.45) / 0.45));

      box.current.style.transform = `translateY(${(drop - 1) * 100}vh)`;
      tissue.current.style.transform = `translateY(${(1 - pull) * 85}%)`;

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

          <div className="w-[min(90vw,40rem,90vh)] shrink-0 pt-[10%] md:w-[min(55vw,40rem,115vh)] md:pt-[5%]">
            <div
              ref={box}
              className="relative aspect-[2/1]"
              style={{ transform: "translateY(-100vh)" }}
            >
              <div className="absolute left-[21%] top-[12%] h-[8.5%] w-[58%] rounded-full bg-[#e00202]" />

              <img
                src="/base_box-tissue_1.webp"
                alt="Papyrus Grand multi purpose tissue box"
                fill
                sizes="(max-width: 768px) 90vw, 40rem"
                className="pointer-events-none"
              />

              {/* Tissue: on top of the box, clipped at the slot's front edge */}
              <div
                className="pointer-events-none absolute inset-x-0 -top-full bottom-[79.5%]"
                style={{
                  clipPath: `polygon(
                    0% 0%, 100% 0%, 100% 88%,
                    79% 96.47%, 78.72% 98.24%, 77.94% 99.53%, 76.88% 100%,
                    23.13% 100%, 22.06% 99.53%, 21.28% 98.24%, 21% 96.47%,
                    0% 88%
                  )`,
                }}
              >
                <div className="absolute inset-x-0 top-[82.99%] aspect-[2/1]">
                  <div className="absolute left-[19%] top-[-33.7%] h-[62%] w-[62%]">
                    <div
                      ref={tissue}
                      className="relative h-full w-full"
                      style={{ transform: "translateY(85%)" }}
                    >
                      <img
                        src="https://i.ibb.co/ddndct8/tissue-fr.png"
                        alt="tissue"
                        fill
                        sizes="(max-width: 768px) 60vw, 25rem"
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