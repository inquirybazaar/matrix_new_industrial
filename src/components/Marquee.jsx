const DEFAULT_ITEMS = [
  "Ultra soft",
  "Extra absorbent",
  "Strong & durable",
  "Hygienically packed",
  "Bulk pricing",
  "Fast delivery",
];

/* Wavy, hand-torn looking top and bottom edge of the sheet (used as a CSS mask) */
const svgUrl = (path, h = 16) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 ${h}' preserveAspectRatio='none'><path d='${path}' fill='black'/></svg>`
  )}")`;

const EDGE_TOP = svgUrl("M0 9 C9 2 20 3 30 9 S52 16 62 9 S80 3 90 9 V16 H0Z");
const EDGE_BOTTOM = svgUrl("M0 7 C9 14 20 13 30 7 S52 0 62 7 S80 13 90 7 V0 H0Z");

const PAPER_MASK = `${EDGE_TOP} top / 90px 16px repeat-x, ${EDGE_BOTTOM} bottom / 90px 16px repeat-x, linear-gradient(#000, #000) center / 100% calc(100% - 28px) no-repeat`;

/* Soft vertical folds / pleats across the sheet */
const FOLDS =
  "linear-gradient(90deg, rgb(60 80 60 / 0.07) 0%, rgb(255 255 255 / 0) 4%, rgb(255 255 255 / 0.7) 9%, rgb(60 80 60 / 0.05) 15%, rgb(255 255 255 / 0) 24%, rgb(255 255 255 / 0.6) 31%, rgb(60 80 60 / 0.08) 38%, rgb(255 255 255 / 0) 47%, rgb(255 255 255 / 0.65) 55%, rgb(60 80 60 / 0.05) 63%, rgb(255 255 255 / 0) 72%, rgb(255 255 255 / 0.6) 80%, rgb(60 80 60 / 0.07) 88%, rgb(255 255 255 / 0) 100%)";

/* Diamond embossing, like real quilted tissue */
const EMBOSS =
  "repeating-linear-gradient(45deg, rgb(29 83 56 / 0.07) 0 1px, transparent 1px 11px), repeating-linear-gradient(-45deg, rgb(29 83 56 / 0.07) 0 1px, transparent 1px 11px)";

function Sparkle({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0c.8 6.7 5.3 11.2 12 12-6.7.8-11.2 5.3-12 12-.8-6.7-5.3-11.2-12-12C6.7 11.2 11.2 6.7 12 0Z" />
    </svg>
  );
}

function Group({ items, hidden = false }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((text, i) => (
        <li key={`${text}-${i}`} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 text-lg font-bold uppercase tracking-[0.2em] [text-shadow:0_1px_0_rgb(255_255_255/0.9)] sm:text-xl ${
              i % 2 ? "italic text-[#e0654f]" : "text-[#1d3a2c]"
            }`}
          >
            {text}
          </span>
          <Sparkle className={`h-4 w-4 ${i % 2 ? "text-[#1d5338]" : "text-[#f4958a]"}`} />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee({ items = DEFAULT_ITEMS }) {
  const group = [...items, ...items];

  return (
    <section aria-label="Product highlights" className="overflow-hidden bg-white py-4">
      
      {/* Hidden SVG filter that creates the crinkled paper relief */}
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <filter id="tissue-crinkle" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="3" seed="7" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#ffffff" surfaceScale="3">
            <feDistantLight azimuth="235" elevation="62" />
          </feDiffuseLighting>
        </filter>
      </svg>

      {/* Wrapper carries the shadow so it follows the wavy edges */}
      <div className="tissue-wrap -mx-8 -rotate-[0.8deg] [filter:drop-shadow(0_10px_10px_rgb(60_80_60/0.22))]">
        <div
          className="relative bg-[#fffefb] py-[2.4rem]"
          style={{
            backgroundImage: `${FOLDS}, ${EMBOSS}`,
            WebkitMask: PAPER_MASK,
            mask: PAPER_MASK,
          }}
        >
          {/* crumpled relief */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40 mix-blend-multiply"
          >
            <rect width="100%" height="100%" filter="url(#tissue-crinkle)" />
          </svg>

          {/* sliding text, fading at both ends */}
          <div
            className="relative overflow-hidden"
            style={{
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
              maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div className="tissue-track flex w-max">
              <Group items={group} />
              <Group items={group} hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}