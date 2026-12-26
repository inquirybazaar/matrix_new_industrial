"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"] });

// Product cut-outs (transparent PNG/WebP) go in /public/story/.
// imageWidth is in design pixels.
const defaultStories = [
  { title: "2008", text: "We started with paper napkins, under Mr. Praveen Bhagwat.", image: "/story/napkins.png", imageWidth: 190 },
  { title: "Papyrus", text: "Our own brand, on tissue, towels and rolls.", image: "/story/toilet-roll.png", imageWidth: 126 },
  { title: "~100", text: "products now, from cocktail napkins to 72 metre foil.", image: "/story/cling-film.png", imageWidth: 278 },
  { title: "1 to 4 ply", text: "One for cocktails, four for the kitchen.", image: "/story/kitchen-towels.png", imageWidth: 184 },
  { title: "Your name", text: "goes on next. Printed napkins start at an order of 500 to 600.", cta: { label: "See custom printing", href: "/custom-printing" } },
];

// ---- design sizes (match the 1:1 mock-up) ----
const PANEL = 516; //     width of one sheet
const STAGE_H = 715; //   height of the whole composition
const PAPER_TOP = 205;
const PAPER_H = 380;
const ROLL_FULL = 166; // roll diameter at the start
const ROLL_END = 117; //  roll diameter at the end
const RIGHT_GAP = 136; // where the roll parks, measured from the right edge
const CAP = 0.34; //      how flat the top ellipse looks

// ---- scroll feel ----
const SCROLL_RATIO = 1.15; // scroll pixels per pixel of paper. Higher = slower
const EASE_MS = 110; //       higher = floatier

const BLUE = "#0a6fa3";
const RED = "#d41420";

const DOTS = "radial-gradient(circle, transparent 0 2.6px, #e8ebf0 3.2px 5.4px, transparent 6px)";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x) => x * x * (3 - 2 * x);

export default function TissueRollScroll({ stories = defaultStories, heading = "Our story, on one roll" }) {
  const section = useRef(null);
  const stage = useRef(null);
  const paper = useRef(null);
  const track = useRef(null);
  const roll = useRef(null);
  const body = useRef(null);
  const cap = useRef(null);
  const spin = useRef(null);
  const base = useRef(null);
  const panels = useRef([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const total = stories.length * PANEL;
    let size = { s: 1, w: 1440, start: PANEL };
    let target = 0;
    let current = 0;
    let raf = 0;
    let last = 0;

    // Everything is written straight to the DOM: no React re-render per frame.
    const draw = (p) => {
      const { w, start } = size;
      const length = start + (total - start) * p; // paper unrolled so far
      const x = Math.min(length, w - RIGHT_GAP); //   roll position on screen
      const pan = length - x; //                      how far the paper has slid left
      const d = ROLL_FULL - (ROLL_FULL - ROLL_END) * p;
      const capH = d * CAP;
      const turn = length / (d / 2); //               radians rolled

      paper.current.style.width = `${x + d / 2}px`;
      track.current.style.transform = `translate3d(${-pan}px,0,0)`;

      roll.current.style.transform = `translate3d(${x}px,0,0)`;
      roll.current.style.width = `${d}px`;
      body.current.style.top = `${capH / 2}px`;
      body.current.style.height = `${PAPER_H + 34 - capH / 2}px`;
      body.current.style.borderRadius = `0 0 50% 50% / 0 0 ${capH / 2}px ${capH / 2}px`;
      body.current.style.backgroundPosition = `0 0, ${length % 20}px 0`;
      cap.current.style.height = `${capH}px`;
      spin.current.style.transform = `rotate(${turn}rad)`;
      base.current.style.width = `${d}px`;

      // Each sheet's content rises into place as the roll uncovers it
      panels.current.forEach((panel, i) => {
        if (!panel) return;
        const shown = (length - i * PANEL - 30) / 330;
        Array.from(panel.children).forEach((child, k) => {
          const t = reduced.matches ? 1 : smooth(clamp((shown - k * 0.16) / 0.55));
          child.style.opacity = t;
          child.style.transform = `translate3d(0,${(1 - t) * 34}px,0)`;
        });
      });
    };

    const readTarget = () => {
      const rect = section.current.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      target = distance > 0 ? clamp(-rect.top / distance) : 0;
    };

    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      // frame-rate independent easing (same feel at 60Hz and 120Hz)
      current += (target - current) * (reduced.matches ? 1 : 1 - Math.exp(-dt / EASE_MS));
      if (Math.abs(target - current) < 0.0002) current = target;
      draw(current);
      raf = current === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readTarget();
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const s = clamp(Math.min(vw / 1200, vh / STAGE_H), 0.55, 1);
      const w = vw / s;
      size = { s, w, start: Math.min(PANEL * 1.1, w - RIGHT_GAP) };
      stage.current.style.width = `${w}px`;
      stage.current.style.transform = `translateY(-50%) scale(${s})`;
      section.current.style.height = `${(total - size.start) * s * SCROLL_RATIO + vh}px`;
      readTarget();
      current = target;
      draw(current);
    };

    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [stories]);

  const abs = { position: "absolute" };

  return (
    <section
      ref={section}
      id="tissue-roll"
      aria-label={heading}
      className={figtree.className}
      style={{ position: "relative", height: "300vh", background: BLUE }}
    >
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "clip" }}>
        <div ref={stage} style={{ ...abs, left: 0, top: "50%", height: STAGE_H, width: "100%", transformOrigin: "left center", transform: "translateY(-50%)" }}>
          {/* heading row */}
          <div style={{ ...abs, left: 0, right: 0, top: 101, margin: "0 auto", maxWidth: 1488, padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, color: "#fff" }}>
            <h2 style={{ margin: 0, fontSize: 46, lineHeight: "56px", fontWeight: 800, letterSpacing: "-0.01em" }}>{heading}</h2>
            <p style={{ margin: 0, paddingTop: 24, fontSize: 18, fontWeight: 700, textAlign: "right" }}>Keep scrolling to unroll it</p>
          </div>

          {/* unrolled paper */}
          <div ref={paper} style={{ ...abs, left: 0, top: PAPER_TOP, height: PAPER_H, width: PANEL, overflow: "clip", background: "#fff" }}>
            <div
              ref={track}
              style={{ display: "flex", height: "100%", width: stories.length * PANEL, backgroundImage: DOTS, backgroundSize: "20px 20px", willChange: "transform" }}
            >
              {stories.map((story, i) => (
                <article
                  key={story.title}
                  ref={(el) => (panels.current[i] = el)}
                  style={{ position: "relative", flex: `0 0 ${PANEL}px`, height: "100%", boxSizing: "border-box", padding: "32px 37px 0", borderRight: i < stories.length - 1 ? "2px dashed #b9c4d0" : 0 }}
                >
                  <h3 style={{ margin: 0, fontSize: 68, lineHeight: "80px", fontWeight: 800, color: RED, whiteSpace: "nowrap" }}>{story.title}</h3>
                  <p style={{ margin: "8px 0 0", maxWidth: 325, fontSize: 20, lineHeight: "31px", fontWeight: 500, color: "#1c1a1a" }}>{story.text}</p>
                  {story.cta && (
                    <div style={{ marginTop: 20 }}>
                      <Link href={story.cta.href} style={{ display: "inline-flex", alignItems: "center", height: 55, padding: "0 27px", borderRadius: 999, background: RED, color: "#fff", fontSize: 19, fontWeight: 700, textDecoration: "none" }}>
                        {story.cta.label}
                      </Link>
                    </div>
                  )}
                  {story.image && (
                    <div style={{ ...abs, right: 0, top: 203, width: story.imageWidth }}>
                      <img src={story.image} alt="" style={{ display: "block", width: "100%", height: "auto", filter: "drop-shadow(-6px 8px 9px rgb(30 40 60 / 0.3))" }} />
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* the roll */}
          <div ref={roll} aria-hidden="true" style={{ ...abs, left: 0, top: PAPER_TOP - 17, height: PAPER_H + 34, width: ROLL_FULL, willChange: "transform" }}>
            {/* soft shadow to the right and below */}
            <div ref={base} style={{ ...abs, left: 0, top: 36, bottom: -2, borderRadius: "50% / 28px", boxShadow: "18px 6px 28px rgb(0 30 55 / 0.4)", width: ROLL_FULL }} />
            <div
              ref={body}
              style={{ ...abs, left: 0, right: 0, backgroundImage: `linear-gradient(90deg, rgba(130,145,165,0.28), rgba(255,255,255,0) 22%, rgba(255,255,255,0.5) 38%, rgba(255,255,255,0) 58%, rgba(100,120,145,0.22) 82%, rgba(75,95,125,0.45)), ${DOTS}`, backgroundSize: "100% 100%, 20px 20px", backgroundColor: "#fff" }}
            />
            {/* top face: a circle squashed into an ellipse, so it can turn */}
            <div ref={cap} style={{ ...abs, left: 0, top: 0, width: "100%", containerType: "size" }}>
              <div style={{ ...abs, left: 0, top: 0, width: "100cqw", height: "100cqw", transform: `scaleY(${CAP})`, transformOrigin: "top" }}>
                <div style={{ ...abs, inset: 0, borderRadius: "50%", background: "repeating-radial-gradient(circle, #fff 0 4px, #dde2e9 5px 6px, #fff 7px)", boxShadow: "inset 0 0 0 1px #d5dbe3" }} />
                <div ref={spin} style={{ ...abs, inset: 0, borderRadius: "50%", background: "conic-gradient(from 20deg, rgba(120,135,160,0.28), transparent 35deg 360deg)" }} />
                <div style={{ ...abs, left: "35%", top: "35%", width: "30%", height: "30%", borderRadius: "50%", background: "#4a3320", border: "5px solid #c49461", boxSizing: "border-box" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}