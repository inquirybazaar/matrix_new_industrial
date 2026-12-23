"use client";

import { useEffect, useRef, useState } from "react";

const defaultMessages = [
  { text: "Soft on every touch", tone: "forest" },
  { text: "Strong when it counts", tone: "coral" },
  { text: "Hygienic by design", tone: "forest" },
  // { text: "Made for every industry", tone: "coral" },
];

// ---- scroll feel ----
const SCROLL_PER_SCENE = 260; // vh of scrolling per message. Higher = slower
const SMOOTHING = 0.12; //       lower = floatier, higher = tighter to the scroll
const START_EARLY = 0.35; // fraction of the screen height. Higher = starts sooner
const H = 20; // paper width = roll height
const X0 = 7; // where the strip starts
const X1 = 93; // where the strip ends
const TOP = 3.5; // strip top offset
const R0 = 0.425 * H; // full roll radius
const RMIN = 0.2 * H; // nearly-empty roll radius
const RC = 0.15 * H; // cardboard core radius
const CAP = 0.3; // cap ellipse squash (top-down perspective)

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x) => x * x * (3 - 2 * x);
const c = (n) => `${n.toFixed(3)}cqw`;

const tones = { forest: "#2c5e45", coral: "#f56a66" };

// ---- premium paper material ----
const IVORY = "#fffdf9";
const IVORY_SHADE = "#ece6dc";

// fine paper-fibre noise, generated as an inline SVG (no image file needed)
const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.42  0 0 0 0 0.36  0 0 0 0 0.3  0 0 0 0.9 -0.25'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

// quilted diamond emboss: a dark groove line plus a light ridge line beside it
const quiltLayers = (dark, light) => {
  const P = 1.2;
  const groove = (deg) =>
    `repeating-linear-gradient(${deg}deg, rgba(110,98,86,${dark}) 0 ${c(0.1)}, transparent ${c(0.1)} ${c(P)})`;
  const ridge = (deg) =>
    `repeating-linear-gradient(${deg}deg, transparent 0 ${c(0.14)}, rgba(255,255,255,${light}) ${c(0.14)} ${c(0.28)}, transparent ${c(0.28)} ${c(P)})`;
  return [groove(45), groove(-45), ridge(45), ridge(-45)];
};

export default function TissueRollScroll({ messages = defaultMessages, eyebrow = "Softness and quality you will never forget" }) {
  const wrap = useRef(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const N = messages.length;
const bannerOpacity = 1 - smooth(clamp((progress * N) / 0.05));
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = wrap.current;
    let target = 0;
    let current = 0;
    let raf = 0;

   const readTarget = () => {
  const rect = el.getBoundingClientRect();
  const total = rect.height - window.innerHeight;
  // never more than the space above the section, so it still starts at 0 on page load
  const lead = Math.max(0, Math.min(window.innerHeight * START_EARLY, rect.top + window.scrollY));
  target = total > 0 ? clamp((lead - rect.top) / (total + lead)) : 0;
};
    const tick = () => {
      current += (target - current) * SMOOTHING;
      if (Math.abs(target - current) < 0.0002) current = target;
      setProgress(current);
      raf = current === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readTarget();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    readTarget();
    current = target;
    setProgress(current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // which scene + how far through it
  const i = Math.min(N - 1, Math.floor(progress * N));
  const tt = reduced ? 0.7 : progress * N - i;
  const isLast = i === N - 1;

  // scene timeline
const appear = smooth(clamp(tt / 0.05)); //          roll fades/scales in
const move = smooth(clamp((tt - 0.02) / 0.68)); //   roll travels, paper unrolls
  const exit = smooth(clamp((tt - 0.72) / 0.15)); //  roll leaves to the right
  const fadeOut = isLast || reduced ? 0 : smooth(clamp((tt - 0.88) / 0.12)); // strip fades before next scene

  const r = R0 - (R0 - RMIN) * move;
  const capH = 2 * r * CAP;
  const cx = X0 + (X1 - X0) * move + 24 * exit;
  const travel = (X1 - X0) * move + 24 * exit;
  const msg = messages[i];

  return (
    <section
      ref={wrap}
      id="tissue-roll"
      aria-label="Tissue roll animation"
      className="relative"
      style={{ height: `${N * SCROLL_PER_SCENE}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#fdfaf8,#f1f6f0)]">
       {/* banner shown before the transition starts */}
<img
  src="/logo.webp"
  alt=""
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain object-center"
 style={{ opacity: bannerOpacity * 0.35 }}
  width={100}
  height={90}
/>
        <p className="mb-[1.2rem] flex items-center gap-[0.6rem] text-[0.7rem] font-bold uppercase tracking-[0.18em]">
          <span aria-hidden="true" className="h-px w-[1.6rem] bg-coral" />
          {eyebrow}
        </p>

        <div className="relative w-full max-w-[80rem] [container-type:inline-size]">
          <div className="relative w-full" style={{ height: c(H + 10) }}>
            {/* ---- unrolled paper strip ---- */}
            <div
              className="absolute"
              style={{
                left: c(X0),
                top: c(TOP),
                width: c(X1 - X0),
                height: c(H),
                opacity: 1 - fadeOut,
                clipPath: `inset(0 ${((1 - move) * 100).toFixed(2)}% 0 0)`,
              }}
            >
              {/* base sheet: warm ivory, quilt emboss, soft folds */}
              <div
                className="absolute inset-0 rounded-[0.25cqw]"
                style={{
                  backgroundImage: [
                    ...quiltLayers(0.07, 0.85),
                    // gentle undulation, like soft paper lying loose
                    "linear-gradient(90deg, rgba(120,105,90,0.05), transparent 12%, rgba(255,255,255,0.35) 26%, transparent 40%, rgba(120,105,90,0.04) 58%, rgba(255,255,255,0.3) 74%, transparent 88%, rgba(120,105,90,0.05))",
                    "linear-gradient(180deg,#fffefb,#faf6ef 50%,#f1ebe1)",
                  ].join(","),
                  boxShadow:
                    "inset 0 0.25cqw 0.4cqw rgba(255,255,255,0.9), inset 0 -0.3cqw 0.6cqw rgba(120,100,80,0.18), 0 0.7cqw 1.3cqw -0.6cqw rgba(60,45,30,0.38)",
                }}
              />

              {/* fibre grain */}
              <div
                className="absolute inset-0 rounded-[0.25cqw]"
                style={{ backgroundImage: GRAIN, mixBlendMode: "multiply", opacity: 0.45 }}
              />

              {/* perforation: dashed tear line between sheets */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: "linear-gradient(180deg, rgba(90,75,60,0.45) 55%, transparent 55%)",
                  backgroundSize: `${c(0.2)} ${c(0.9)}`,
                  WebkitMaskImage: `repeating-linear-gradient(90deg, transparent 0 ${c(19)}, #000 ${c(19)} ${c(19.2)})`,
                  maskImage: `repeating-linear-gradient(90deg, transparent 0 ${c(19)}, #000 ${c(19)} ${c(19.2)})`,
                }}
              />

              {/* soft shadow cast by the roll onto the paper */}
              <div
                className="absolute bottom-0 top-0"
                style={{
                  left: `calc(${(move * 100).toFixed(2)}% - ${c(7)})`,
                  width: c(7),
                  background: "linear-gradient(90deg, rgba(70,55,40,0), rgba(70,55,40,0.22))",
                }}
              />

              {/* printed message */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="whitespace-nowrap font-extrabold tracking-tight mix-blend-multiply"
                  style={{
                    fontSize: c(6),
                    color: tones[msg.tone] ?? tones.forest,
                    opacity: 0.9,
                    textShadow: "0 0.06cqw 0 rgba(255,255,255,0.85)",
                  }}
                >
                  {msg.text}
                </span>
              </div>
            </div>

            {/* ---- rolling tissue roll ---- */}
            <div
              aria-hidden="true"
              className="absolute"
              style={{
                left: c(cx - r),
                top: c(TOP - capH / 2),
                width: c(2 * r),
                height: c(H + capH),
                opacity: appear,
                transform: `scale(${(0.85 + 0.15 * appear).toFixed(3)})`,
                transformOrigin: "50% 100%",
              }}
            >
              {/* ground shadow */}
              <div
                className="absolute"
                style={{
                  left: "-8%",
                  width: "116%",
                  bottom: c(-capH * 0.35),
                  height: c(capH * 1.1),
                  background: "radial-gradient(ellipse at center, rgba(40,25,10,0.38), rgba(0,0,0,0) 70%)",
                  filter: "blur(0.3cqw)",
                }}
              />

              {/* cylinder body */}
              <div
                className="absolute inset-x-0"
                style={{
                  top: c(capH / 2),
                  height: c(H),
                  borderRadius: `0 0 ${c(r)} ${c(r)} / 0 0 ${c(capH / 2)} ${c(capH / 2)}`,
                  backgroundImage: [
                    // top/bottom edge falloff
                    "linear-gradient(180deg, rgba(0,0,0,0.10), transparent 8%, transparent 90%, rgba(60,40,20,0.16))",
                    // soft specular highlight
                    "linear-gradient(90deg, transparent 30%, rgba(255,255,255,0.6) 38%, transparent 49%)",
                    // cylindrical lighting
                    "linear-gradient(90deg, rgba(60,40,20,0.30), rgba(0,0,0,0) 22%, rgba(255,255,255,0) 52%, rgba(60,40,20,0.10) 80%, rgba(60,40,20,0.36))",
                    // quilt wraps around and turns with the roll
                    ...quiltLayers(0.06, 0.7),
                    // wrapped paper layers
                    `repeating-linear-gradient(90deg, ${IVORY} 0 ${c(0.5)}, ${IVORY_SHADE} ${c(0.5)} ${c(0.62)})`,
                  ].join(","),
                  backgroundPosition: `0 0, 0 0, 0 0, ${Array(5).fill(`${c(-travel)} 0`).join(", ")}`,
                  boxShadow: "0 0 1.4cqw rgba(60,40,20,0.2)",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    borderRadius: "inherit",
                    backgroundImage: GRAIN,
                    mixBlendMode: "multiply",
                    opacity: 0.4,
                  }}
                />
              </div>

              {/* top face with paper spiral + cardboard core */}
              <div
                className="absolute inset-x-0 top-0 rounded-[50%]"
                style={{
                  height: c(capH),
                  backgroundImage: [
                    "radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.55), rgba(0,0,0,0) 65%)",
                    `repeating-radial-gradient(ellipse at center, ${IVORY} 0 ${c(0.16)}, #e6dfd3 ${c(0.16)} ${c(0.28)})`,
                  ].join(","),
                  boxShadow: "inset 0 0 0.8cqw rgba(60,40,20,0.22)",
                }}
              >
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%]"
                  style={{
                    width: c(2 * RC),
                    height: c(2 * RC * CAP),
                    background: "linear-gradient(180deg,#d2a874,#a8784a)",
                    boxShadow: "0 0 0.3cqw rgba(0,0,0,0.35)",
                  }}
                >
                  <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%]"
                    style={{
                      width: "62%",
                      height: "62%",
                      background: "radial-gradient(ellipse at 50% 35%, #5a4028, #241911)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scene counter */}
        <div
          className="absolute right-[1.2rem] top-1/2 flex -translate-y-1/2 flex-col items-center gap-[0.6rem]"
          aria-hidden="true"
        >
          {messages.map((_, k) => (
            <span
              key={k}
              className={`block w-[0.35rem] rounded-full transition-all duration-300 ${
                k === i ? "h-[1.6rem] bg-coral" : "h-[0.35rem] bg-coral/30"
              }`}
            />
          ))}
        </div>

<p
  className="absolute bottom-[1.6rem] z-30 rounded-full bg-white/80 px-[0.9rem] py-[0.4rem] text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted transition-opacity duration-300"
  style={{ opacity: i === 0 && tt < 0.15 ? 1 : 0 }}
>
  Scroll to unroll
</p>
      </div>
    </section>
  );
}