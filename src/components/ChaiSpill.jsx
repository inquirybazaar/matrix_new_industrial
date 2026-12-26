"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"] });

// Everything is drawn on a 930 x 420 "table" and scaled to fit the screen.
const W = 930;
const H = 420;
const BRUSH = 64; //       wiping radius
const SPEED = 620; //      auto-wipe speed, design px per second
const START_DELAY = 900; // pause before the towel appears (ms)

const PARK_START = { x: 838, y: 88 };
const PARK_END = { x: 40, y: 8 };
const ROUTE = [
  [820, 155], [150, 148], [135, 230], [835, 225], [720, 300], [130, 315],
  [24, 227], [72, 349], [300, 325], [650, 310], [863, 332], [815, 382],
].map(([x, y]) => ({ x, y }));

const SPILL = [
  [163, 110], [300, 110], [480, 110], [634, 110], [660, 124], [750, 142], [795, 158], [835, 190], [857, 215],
  [848, 238], [820, 254], [770, 272], [735, 286], [690, 320], [640, 336], [560, 346], [459, 357], [339, 347],
  [219, 354], [160, 342], [124, 319], [111, 284], [104, 249], [120, 224], [139, 196], [131, 176], [113, 148],
  [119, 126], [140, 113],
];
const DROPS = [[24, 227, 10], [72, 349, 21], [863, 332, 20], [815, 382, 11]];

function blob(points) {
  const path = new Path2D();
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  path.moveTo(...mid(points[points.length - 1], points[0]));
  points.forEach((p, i) => path.quadraticCurveTo(...p, ...mid(p, points[(i + 1) % points.length])));
  path.closePath();
  return path;
}

const dropPath = ([x, y, r]) =>
  blob(Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    const k = r * (i % 2 ? 0.8 : 1.15);
    return [x + Math.cos(a) * k, y + Math.sin(a) * k];
  }));

export default function ChaiSpill() {
  const stage = useRef(null);
  const canvas = useRef(null);
  const towel = useRef(null);
  const stain = useRef(null);
  const cells = useRef([]); // small squares of spill, used to measure progress
  const total = useRef(1);
  const pos = useRef({ ...PARK_START });
  const last = useRef(null); // last pointer position while hand-wiping
  const raf = useRef(0);
  const timer = useRef(0);
  const done = useRef(false);
  const [percent, setPercent] = useState(0);

  const moveTowel = useCallback((p, visible = true) => {
    pos.current = p;
    const el = towel.current;
    el.style.left = `${(p.x / W) * 100}%`;
    el.style.top = `${(p.y / H) * 100}%`;
    el.style.opacity = visible ? 1 : 0;
    el.style.transform = `translate(-50%,-50%) rotate(${9 + Math.sin(p.x / 60) * 5}deg) scale(${visible ? 1 : 0.6})`;
  }, []);

  const stopAuto = useCallback(() => {
    clearTimeout(timer.current);
    cancelAnimationFrame(raf.current);
  }, []);

  const finish = useCallback(() => {
    done.current = true;
    cells.current = [];
    const ctx = canvas.current.getContext("2d");
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.current.width, canvas.current.height);
    ctx.restore();
    stain.current.style.opacity = 1;
    setPercent(100);
  }, []);

  // erase the spill along a line from a to b
  const wipe = useCallback((a, b) => {
    if (done.current) return;
    const ctx = canvas.current.getContext("2d");
    const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 12));
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";

    for (let i = 0; i <= steps; i++) {
      const x = a.x + ((b.x - a.x) * i) / steps;
      const y = a.y + ((b.y - a.y) * i) / steps;
      const g = ctx.createRadialGradient(x, y, BRUSH * 0.6, x, y, BRUSH);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, BRUSH, 0, Math.PI * 2);
      ctx.fill();
      cells.current = cells.current.filter(([cx, cy]) => Math.hypot(cx - x, cy - y) > BRUSH * 0.8);
    }
    ctx.restore();

    const ratio = 1 - cells.current.length / total.current;
    if (ratio >= 0.97) return finish();
    stain.current.style.opacity = ratio;
    setPercent(Math.round(ratio * 100));
  }, [finish]);

  const autoWipe = useCallback((delay = 0) => {
    stopAuto();
    last.current = null;

    timer.current = setTimeout(() => {
      if (done.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        moveTowel(PARK_END);
        return;
      }

      moveTowel(pos.current); // the towel appears
      const route = [...ROUTE, PARK_END];
      let leg = 0;
      let from = { ...pos.current };
      let began = performance.now() + 350;

      const step = (now) => {
        const to = route[leg];
        const duration = Math.max(160, (Math.hypot(to.x - from.x, to.y - from.y) / SPEED) * 1000);
        const t = Math.min(1, Math.max(0, (now - began) / duration));
        const e = 0.5 - Math.cos(t * Math.PI) / 2;
        const next = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e };
        const scrubbing = leg > 0 && leg < route.length - 1;
        if (t > 0 && leg < route.length - 1) wipe(pos.current, next);
        // a little scrubbing wobble, only visual
        moveTowel(next);
        if (scrubbing) towel.current.style.marginTop = `${Math.sin(now / 55) * 0.6}%`;

        if (t === 1) {
          from = to;
          began = now;
          leg += 1;
        }
        if (leg < route.length) raf.current = requestAnimationFrame(step);
        else {
          towel.current.style.marginTop = 0;
          if (!done.current) finish();
        }
      };
      raf.current = requestAnimationFrame(step);
    }, delay);
  }, [finish, moveTowel, stopAuto, wipe]);

  const spill = useCallback(() => {
    stopAuto();
    const el = canvas.current;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    el.width = W * dpr;
    el.height = H * dpr;
    const ctx = el.getContext("2d");

    const main = blob(SPILL);
    const shapes = [main, ...DROPS.map(dropPath)];

    // measure the spill before scaling the canvas
    cells.current = [];
    for (let x = 5; x < W; x += 10)
      for (let y = 5; y < H; y += 10)
        if (shapes.some((s) => ctx.isPointInPath(s, x, y))) cells.current.push([x, y]);
    total.current = cells.current.length || 1;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const fill = ctx.createLinearGradient(100, 80, 860, 380);
    fill.addColorStop(0, "#bb763a");
    fill.addColorStop(0.55, "#985321");
    fill.addColorStop(1, "#85461a");
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#7d4319";
    shapes.forEach((s) => {
      ctx.stroke(s);
      ctx.fillStyle = fill;
      ctx.fill(s);
    });

    // wet shine
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    [[280, 116, 130, 8], [590, 308, 115, 11]].forEach(([x, y, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    done.current = false;
    stain.current.style.opacity = 0;
    towel.current.style.marginTop = 0;
    moveTowel({ ...PARK_START }, false);
    setPercent(0);
  }, [moveTowel, stopAuto]);

  // spill on load, start wiping once the table is on screen
  useEffect(() => {
    spill();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!last.current) autoWipe(START_DELAY);
    }, { threshold: 0.6 });
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      stopAuto();
    };
  }, [spill, autoWipe, stopAuto]);

  // hand-wiping: the towel follows the mouse or finger and takes over from auto
  const onPointerMove = (event) => {
    const rect = stage.current.getBoundingClientRect();
    const p = {
      x: ((event.clientX - rect.left) / rect.width) * W,
      y: ((event.clientY - rect.top) / rect.height) * H,
    };
    stopAuto();
    towel.current.style.marginTop = 0;
    moveTowel(p);
    wipe(last.current ?? p, p);
    last.current = p;
  };

  // if you stop part-way and move off the table, the towel finishes the job
  const release = () => {
    if (!last.current) return;
    last.current = null;
    if (!done.current) autoWipe(1500);
  };

  const outline = "rounded-full border-2 border-[#1c1a1a] px-4 py-2 text-[13px] font-bold transition hover:bg-[#1c1a1a] hover:text-white";

  return (
    <section className={`${figtree.className} bg-white px-4 py-14 text-[#1c1a1a]`}>
      <div className="mx-auto max-w-[1130px]">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[clamp(1.5rem,3.4vw,2rem)] font-extrabold leading-tight">Chai spilled. Grab a towel.</h2>
          <p className="text-[14px] text-[#5f5a57]">Move across the spill to wipe it up.</p>
        </div>

        {/* TABLE */}
        <div
          ref={stage}
          onPointerMove={onPointerMove}
          onPointerDown={onPointerMove}
          onPointerLeave={release}
          onPointerUp={release}
          onPointerCancel={release}
          className="relative mt-4 cursor-none touch-none select-none overflow-hidden rounded-[18px]"
          style={{
            aspectRatio: `${W} / ${H}`,
            containerType: "inline-size",
            backgroundColor: "#d6eeec",
            backgroundImage:
              "linear-gradient(90deg, #fff 0 4px, transparent 4px), linear-gradient(#fff 0 4px, transparent 4px)",
            backgroundSize: "8.87cqw 8.87cqw",
            backgroundPosition: "-0.2cqw -0.2cqw",
          }}
        >
          {/* hidden message under the spill */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-[18.5cqw] font-extrabold leading-none text-[#d41420]">4 ply</p>
            <p className="mt-[2.4cqw] max-w-[36cqw] text-[max(11px,1.95cqw)] font-bold leading-snug">
              Papyrus kitchen towel, 40 to 48 rolls in a carton
            </p>
          </div>

          {/* cup and saucer */}
          <svg viewBox="0 0 140 140" aria-hidden="true" className="absolute right-[2.5%] top-[6%] w-[15%]">
            <circle cx="75" cy="74" r="64" fill="#000" opacity="0.14" />
            <circle cx="69" cy="69" r="63" fill="#fff" stroke="#d41420" strokeWidth="4" />
            <circle cx="70" cy="70" r="45" fill="#e8ecec" />
            <circle cx="55" cy="106" r="14" fill="none" stroke="#fff" strokeWidth="8" />
            <circle cx="66" cy="68" r="44" fill="#fff" />
            <circle cx="66" cy="68" r="32" fill="#9c5a25" />
            <path d="M42 68a24 24 0 0 1 24-24" fill="none" stroke="#e0a066" strokeWidth="5" strokeLinecap="round" />
          </svg>

          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />

          {/* paper towel */}
          <div
            ref={towel}
            aria-hidden="true"
            className="pointer-events-none absolute aspect-square w-[14%] rounded-[1cqw] bg-white opacity-0 shadow-[0_1.2cqw_2.4cqw_rgb(60_40_20/0.28),0.3cqw_0.4cqw_0_#e9e6e2]"
            style={{
              backgroundImage: "radial-gradient(circle, #e6e1dc 0 0.13cqw, transparent 0.2cqw), radial-gradient(circle at 50% 45%, #f6f1ec, #fff 70%)",
              backgroundSize: "1.3cqw 1.3cqw, 100% 100%",
              transition: "opacity .3s, scale .3s",
            }}
          >
            {/* soaks up chai as you wipe */}
            <div ref={stain} className="absolute inset-0 rounded-[inherit] opacity-0 mix-blend-multiply" style={{ background: "radial-gradient(circle at 42% 42%, rgb(155 90 40 / 0.85), rgb(190 135 85 / 0.45) 45%, transparent 75%)" }} />
          </div>
        </div>

        {/* CONTROLS */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <p aria-live="polite" className="mr-6 min-w-[92px] text-[14px] font-bold">
            {percent === 100 ? "All clean" : `${percent}% wiped`}
          </p>
          <button type="button" onClick={() => autoWipe(0)} className="rounded-full border-2 border-[#d41420] bg-[#d41420] px-4 py-2 text-[13px] font-bold text-white transition hover:brightness-110">
            Wipe it for me
          </button>
          <button type="button" onClick={() => { spill(); autoWipe(START_DELAY); }} className={outline}>
            Spill it again
          </button>
          <Link href="/products/kitchen-towels" className={outline}>
            See kitchen towels
          </Link>
        </div>
      </div>
    </section>
  );
}