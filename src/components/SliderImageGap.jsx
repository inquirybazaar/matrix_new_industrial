"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (x) => x * x * (3 - 2 * x);

// Scroll-driven: the box slides down from the top, then the tissue rises out of it.
export default function SlideImageGap() {
  const wrap = useRef(null);
  const box = useRef(null);
  const tissue = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const draw = () => {
      raf = 0;
      const rect = wrap.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.6; // begin once the gap is 40% into the screen
      const p = motion.matches ? 1 : clamp((start - rect.top) / (start + rect.height - vh));
      const drop = ease(clamp(p / 0.4)); // box: first 40% of the scroll
      const pull = ease(clamp((p - 0.45) / 0.45)); // tissue: 45% to 90%
      box.current.style.transform = `translateY(${(drop - 1) * 100}vh)`;
      tissue.current.style.transform = `translateY(${(1 - pull) * 85}%)`;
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
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#fdfaf8,#f4eef6)]">
        {/* padding leaves headroom for the tissue above the box */}
        <div className="w-[min(90vw,40rem,115vh)] pt-[10%]">
          <div ref={box} className="relative aspect-[2/1] -translate-y-[100vh]">
            {/* inside of the box, seen through the opening */}
            <div className="absolute left-[23%] top-[13%] h-[8.5%] w-[54%] rounded-full bg-[#4a0a50]" />

            {/* everything below the opening is clipped, so the tissue appears to come out of it */}
            <div className="absolute inset-x-0 -top-full bottom-[79.5%] overflow-hidden">
              {/* this inner box lines up with the tissue box again */}
              <div className="absolute inset-x-0 top-[82.99%] aspect-[2/1]">
                <div className="absolute left-[19%] top-[-33.7%] h-[62%] w-[62%]">
                  <div ref={tissue} className="relative h-full w-full translate-y-[85%]">
                    <Image src="/tissue_fr.png" alt="" fill sizes="(max-width: 640px) 60vw, 25rem" />
                  </div>
                </div>
              </div>
            </div>

            <Image
              src="/base_box-tissue.png"
              alt="Papyrus Grand multi purpose tissue box"
              fill
              sizes="(max-width: 640px) 90vw, 40rem"
              className="pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}