"use client";

import { useEffect, useRef, useState } from "react";
import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"] });

const SIZES = ["23×23 cm", "27×27 cm", "30×30 cm", "33×33 cm", "40×40 cm"];
const PLIES = ["1", "2", "3"];
const COLOURS = [
  ["Black", "#1c1a1a"], ["Red", "#d41420"], ["Green", "#1a7a3c"],
  ["Blue", "#0e5aa0"], ["Gold", "#a8731c"], ["Pink", "#c5125e"],
];
const POSITIONS = {
  Centre: { left: "50%", top: "50%" },
  "Top left": { left: "32%", top: "24%" },
  "Top right": { left: "68%", top: "24%" },
  "Bottom left": { left: "32%", top: "76%" },
  "Bottom right": { left: "68%", top: "76%" },
};

// ---- conveyor ----
const STEP = 173; //       distance between napkins (px)
const NAPKIN = 99; //      napkin size on the belt (px)
const MOVE_MS = 1100; //   belt moving
const PRINT_MS = 650; //   belt stopped while the machine prints
const MACHINE_SHIFT = -68; // machine position from the centre (px)

const field = "h-[36px] w-full rounded-[8px] bg-white px-3 text-[13px] text-[#1c1a1a] outline-none focus-visible:ring-2 focus-visible:ring-[#ffb225]";
const label = "mb-[7px] block text-[12px] font-bold";

// The printed name or logo. Sizes are relative to the napkin it sits on.
function Print({ name, logo, colour, position }) {
  const spot = POSITIONS[position];
  const small = position !== "Centre";

  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center" style={{ ...spot, width: small ? "44%" : "74%" }}>
      {logo ? (
        <img src={logo} alt="" className="mx-auto max-h-[34cqw] max-w-full object-contain" style={small ? { maxHeight: "22cqw" } : undefined} />
      ) : (
        <span
          className="font-extrabold"
          style={{ color: colour, fontSize: `${Math.min(small ? 7 : 10.5, (small ? 72 : 125) / Math.max(name.length, 1))}cqw` }}
        >
          {name}
        </span>
      )}
    </div>
  );
}

function Napkin({ children, className = "", style }) {
  return (
    <div className={`bg-white ${className}`} style={{ containerType: "inline-size", ...style }}>
      <div className="pointer-events-none absolute inset-[5%] border-[3px] border-dotted border-[#e4e4e4]" />
      <div className="pointer-events-none absolute inset-[9%] border-2 border-dotted border-[#ececec]" />
      {children}
    </div>
  );
}

function Conveyor({ print }) {
  const wrap = useRef(null);
  const items = useRef(new Map());
  const press = useRef(null);
  const belt = useRef(null);
  const [reach, setReach] = useState(5); // napkins on each side of the machine

  useEffect(() => {
    const el = wrap.current;
    const resize = new ResizeObserver(([entry]) =>
      setReach(Math.ceil(entry.contentRect.width / 2 / STEP) + 2),
    );
    resize.observe(el);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let elapsed = 0;
    let before = 0;

    const draw = () => {
      const cycle = Math.floor(elapsed / (MOVE_MS + PRINT_MS));
      const t = elapsed - cycle * (MOVE_MS + PRINT_MS);
      const moving = Math.min(1, t / MOVE_MS);
      const eased = 0.5 - Math.cos(moving * Math.PI) / 2;
      const printing = Math.max(0, (t - MOVE_MS) / PRINT_MS); // 0 → 1
      const stamped = printing >= 0.5;

      items.current.forEach((node, j) => {
        node.style.transform = `translate3d(${(j + eased) * STEP}px,0,0)`;
        // j >= 0 has passed the machine; j = -1 gets printed when the press is down
        node.lastChild.style.opacity = j >= 0 || (j === -1 && stamped) ? 1 : 0;
      });

      press.current.style.transform = `translate3d(0,${Math.sin(printing * Math.PI) * 17}px,0)`;

      const travel = (cycle + eased) * STEP;
      belt.current.style.backgroundPosition = `${travel}px 0`;
      wrap.current.style.setProperty("--turn", `${travel / 11}rad`);
    };

    const tick = (now) => {
      elapsed += before ? Math.min(50, now - before) : 0;
      before = now;
      draw();
      raf = requestAnimationFrame(tick);
    };

    draw();
    if (still) return;

    // only run while the belt is on screen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      before = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    observer.observe(wrap.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reach]);

  const centre = `calc(50% + ${MACHINE_SHIFT}px)`;

  return (
    <div ref={wrap} aria-hidden="true" className="relative h-[246px] overflow-hidden bg-[#0b6059]">
      {/* belt */}
      <div
        ref={belt}
        className="absolute inset-x-0 top-[99px] h-[120px] border-y-[4px] border-[#3b3537] bg-[#1f1a1b]"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent 0 22px, rgb(255 255 255 / 0.07) 22px 25px)" }}
      />

      {/* rollers */}
      {Array.from({ length: reach + 2 }, (_, i) => i - Math.ceil((reach + 2) / 2)).map((n) => (
        <span
          key={n}
          className="absolute top-[222px] size-[22px] rounded-full"
          style={{
            left: `calc(50% + ${n * 203}px)`,
            transform: "rotate(var(--turn, 0rad))",
            background: "conic-gradient(#d5dcdc 0 25%, #7d8b8b 0 50%, #d5dcdc 0 75%, #7d8b8b 0)",
          }}
        />
      ))}

      {/* napkins */}
      {Array.from({ length: reach * 2 + 1 }, (_, i) => i - reach).map((j) => (
        <div
          key={j}
          ref={(node) => (node ? items.current.set(j, node) : items.current.delete(j))}
          className="absolute top-[112px] will-change-transform"
          style={{ left: `calc(${centre} - ${NAPKIN / 2}px)`, width: NAPKIN, height: NAPKIN }}
        >
          <Napkin className="absolute inset-0 rounded-[3px] shadow-[4px_4px_0_#cfd2d2]" />
          <div className="absolute inset-0" style={{ containerType: "inline-size" }}>
            <Print {...print} />
          </div>
        </div>
      ))}

      {/* printing machine */}
      <div className="absolute top-0 z-10 w-0" style={{ left: centre }}>
        <div ref={press} className="absolute left-0 top-[60px]">
          <div className="absolute left-[-15px] top-0 h-[47px] w-[30px] bg-[linear-gradient(90deg,#9aa3a6,#f4f6f6_45%,#8d979a)]" />
          <div className="absolute left-[-56px] top-[45px] h-[21px] w-[112px] rounded-[5px] border-b-[4px] border-[#ffb225] bg-[#e9ecec]" />
        </div>
        <div className="absolute left-[-86px] top-0 grid h-[78px] w-[173px] place-items-center rounded-b-[14px] border-b-[5px] border-[#a90d17] bg-[#d41420]">
          <img src="/logo.webp" alt="" className="max-h-[38px] max-w-[120px] object-contain brightness-0 invert" />
        </div>
      </div>
    </div>
  );
}

export default function LogoNapkin({ onAdd }) {
  const [name, setName] = useState("Your Café");
  const [logo, setLogo] = useState(null); // { url, fileName }
  const [size, setSize] = useState(SIZES[3]);
  const [ply, setPly] = useState("2");
  const [position, setPosition] = useState("Centre");
  const [colour, setColour] = useState(COLOURS[1][1]);
  const [added, setAdded] = useState(false);
  const file = useRef(null);

  useEffect(() => () => logo && URL.revokeObjectURL(logo.url), [logo]);
  useEffect(() => setAdded(false), [name, logo, size, ply, position, colour]);

  const print = { name, logo: logo?.url, colour, position };

  const pickLogo = (event) => {
    const chosen = event.target.files?.[0];
    if (chosen) setLogo({ url: URL.createObjectURL(chosen), fileName: chosen.name });
  };

  const removeLogo = () => {
    setLogo(null);
    file.current.value = "";
  };

  // Pass `onAdd` to connect your own enquiry list; otherwise it is kept in localStorage.
  const addToEnquiry = () => {
    const item = { type: "printed-napkin", name, logoFile: logo?.fileName ?? null, size, ply, position, colour };
    if (onAdd) onAdd(item);
    else {
      try {
        const list = JSON.parse(localStorage.getItem("enquiry") || "[]");
        localStorage.setItem("enquiry", JSON.stringify([...list, item]));
      } catch {
        return;
      }
    }
    setAdded(true);
  };

  return (
    <section className={`${figtree.className} bg-[#0e8077] text-white`}>
      <div className="mx-auto grid max-w-[962px] items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-[54px] md:pb-[48px] md:pt-[57px]">
        {/* PREVIEW */}
        <div className="relative mx-auto aspect-square w-full max-w-[438px] overflow-hidden rounded-[18px] bg-[#0b6963]">
          <div className="absolute left-[7%] top-[7%] size-[86%] rounded-full bg-[#0e7b73]" />
          <div className="absolute left-[15%] top-[13%] size-[70%] -rotate-[7deg]">
            <div className="absolute inset-0 translate-x-[7px] translate-y-[9px] bg-[#dfe3e3] shadow-[0_18px_30px_rgb(0_40_35/0.35)]" />
            <Napkin className="absolute inset-0">
              <span className="absolute inset-y-0 left-1/2 w-px bg-black/10" />
              <span className="absolute inset-x-0 top-1/2 h-px bg-black/10" />
              <Print {...print} />
            </Napkin>
          </div>
          <p className="absolute inset-x-0 bottom-[11px] text-center text-[12px] font-bold">{size}, {ply} ply</p>
        </div>

        {/* FORM */}
        <div>
          <h2 className="text-[30px] font-extrabold leading-tight">See your logo on a napkin</h2>
          <p className="mt-2 text-[13px] leading-[20px]">
            Type a name or add a logo, pick the size, then send it to us for a quote. Your logo stays in your browser until you share it with us.
          </p>

          <label className="mt-[18px] block">
            <span className={label}>Name to print</span>
            <input value={name} maxLength={24} onChange={(e) => setName(e.target.value)} className={field} />
          </label>

          <div className="mt-[16px]">
            <span className={label}>Or use a logo (PNG or JPG)</span>
            <div className="flex items-center gap-3 text-[12px]">
              <button type="button" onClick={() => file.current.click()} className="shrink-0 rounded-full bg-white px-[13px] py-[6px] font-bold text-[#1c1a1a]">
                Choose File
              </button>
              <span className="truncate">{logo?.fileName ?? "No file chosen"}</span>
              {logo && <button type="button" onClick={removeLogo} className="font-bold underline">Remove</button>}
              <input ref={file} type="file" accept="image/png,image/jpeg" onChange={pickLogo} className="hidden" />
            </div>
          </div>

          <div className="mt-[16px] grid grid-cols-3 gap-[11px]">
            {[["Size", size, setSize, SIZES], ["Ply", ply, setPly, PLIES], ["Position", position, setPosition, Object.keys(POSITIONS)]].map(([title, value, set, options]) => (
              <label key={title}>
                <span className={label}>{title}</span>
                <select value={value} onChange={(e) => set(e.target.value)} className={field}>
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
            ))}
          </div>

          <p className={`${label} mt-[16px]`}>Print colour for the name</p>
          <div className="flex gap-[6px]">
            {COLOURS.map(([title, value]) => (
              <button
                key={value}
                type="button"
                aria-label={title}
                aria-pressed={colour === value}
                onClick={() => setColour(value)}
                className={`size-[33px] rounded-full border-2 border-white ${colour === value ? "ring-[3px] ring-[#ffb225]" : ""}`}
                style={{ background: value }}
              />
            ))}
          </div>

          <button type="button" onClick={addToEnquiry} className="mt-[18px] rounded-full bg-white px-[16px] py-[8px] text-[13px] font-bold text-[#1c1a1a] transition hover:bg-[#ffb225]">
            {added ? "Added to enquiry list ✓" : "Add to enquiry list"}
          </button>
        </div>
      </div>

      <Conveyor print={print} />
    </section>
  );
}