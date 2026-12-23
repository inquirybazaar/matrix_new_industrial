"use client";

import Link from "next/link";
import { useState } from "react";
import { company, enquiryHref, productRange } from "@/data/products";

const RED = "#d9141c";
const PINK = "#fdeeee";
const GOLD = "#f5b400";

const U = (n) => `calc(var(--u) * ${n})`;
const KEEP = new Set(["fontWeight", "opacity", "zIndex", "flex", "flexGrow", "flexShrink", "order"]);
const sx = (o = {}) => {
  const r = {};
  for (const k in o) r[k] = typeof o[k] === "number" && !KEEP.has(k) ? U(o[k]) : o[k];
  return r;
};

// absolute box in artboard coordinates
function A({ x, y, w, h, style, className = "", children, ...rest }) {
  return (
    <div
      className={`absolute ${className}`}
      style={{ left: U(x), top: U(y), ...(w != null && { width: U(w) }), ...(h != null && { height: U(h) }), ...sx(style) }}
      {...rest}
    >
      {children}
    </div>
  );
}

// text: x = left edge, y = vertical centre of the FIRST line
function T({ x, y, w, size = 11, lh, weight = 400, color = "#222", align, children, className = "", style }) {
  const l = lh ?? Math.round(size * 1.3 * 10) / 10;
  return (
    <div
      className={`absolute whitespace-nowrap ${className}`}
      style={{
        left: U(x), top: U(y - l / 2), ...(w != null && { width: U(w) }),
        fontSize: U(size), lineHeight: U(l), fontWeight: weight, color, textAlign: align, ...sx(style),
      }}
    >
      {children}
    </div>
  );
}
const Line = ({ children }) => <span className="block">{children}</span>;

function Img({ src, contain = false }) {
  return (
    <img
      src={src}
      alt=""
      onError={(e) => (e.currentTarget.style.display = "none")}
      className={`absolute inset-0 h-full w-full ${contain ? "object-contain" : "object-cover"}`}
    />
  );
}

const ICONS = {
  search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
  user: <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  cart: <><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></>,
  down: <path d="m6 9 6 6 6-6" />,
  up: <path d="m18 15-6-6-6 6" />,
  left: <path d="m15 18-6-6 6-6" />,
  right: <path d="m9 18 6-6-6-6" />,
  check: <path d="M20 6 9 17l-5-5" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M5 12h14M12 5v14" />,
  arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
  bolt: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
  truck: <><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></>,
  shield: <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>,
  headset: <><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" /><path d="M21 16v2a4 4 0 0 1-4 4h-5" /></>,
  package: <><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>,
  droplet: <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />,
  layers: <><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" /><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" /><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" /></>,
  leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></>,
  feather: <><path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z" /><path d="M16 8 2 22" /><path d="M17.5 15H9" /></>,
  clipboard: <><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" /></>,
  medical: <><circle cx="12" cy="12" r="10" /><path d="M8 12h8M12 8v8" /></>,
  badge: <><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" /><path d="m9 12 2 2 4-4" /></>,
  house: <><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>,
  monitor: <><rect width="20" height="14" x="2" y="3" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  car: <><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" /></>,
};

// icon centred on (cx, cy) in artboard coordinates, or inline when cx is omitted
function Ico({ n, size = 16, color = "currentColor", sw = 1.8, cx, cy, className = "", style }) {
  const pos = cx != null ? { position: "absolute", left: U(cx - size / 2), top: U(cy - size / 2) } : {};
  return (
    <svg
      viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" className={`shrink-0 ${className}`}
      style={{ width: U(size), height: U(size), ...pos, ...style }}
    >
      {ICONS[n]}
    </svg>
  );
}

const STAR = "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z";
function Stars({ x, y, size, step, n = 5 }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true" fill={GOLD}
          style={{ position: "absolute", left: U(x + i * step - size / 2), top: U(y - size / 2), width: U(size), height: U(size) }}>
          <path d={STAR} />
        </svg>
      ))}
    </>
  );
}

const RedCheck = ({ cx, cy, size = 16 }) => (
  <span
    className="absolute grid place-items-center rounded-full text-white"
    style={{ left: U(cx - size / 2), top: U(cy - size / 2), width: U(size), height: U(size), background: "#c8141c" }}
  >
    <Ico n="check" size={size * 0.62} sw={3} />
  </span>
);


export default function ProductDetail({ product }) {
  const [pack, setPack] = useState(0);
  const [thumb, setThumb] = useState(0);
  const gallery = product.gallery.slice(0, 5);
  const enquiry = enquiryHref(product, product.packs[pack]);
  const reviewCount = product.reviews.length;
  const rating = reviewCount ? (product.reviews.reduce((t, r) => t + r.rating, 0) / reviewCount).toFixed(1) : null;
  const shift = reviewCount ? 0 : -125; // close the gap when there are no reviews
  const save = product.mrp ? Math.round((1 - product.price / product.mrp) * 100) : 0;
  const features = [
    { i: "feather", l: ["Ultra Soft", "Touch"], x: 554, w: 80 },
    { i: "droplet", l: ["Highly", "Absorbent"], x: 643, w: 80 },
    { i: "layers", l: ["Strong &", "Durable"], x: 734, w: 80 },
    { i: "shield", l: ["Hygienic", "& Safe"], x: 824, w: 80 },
    { i: "leaf", l: ["Multi", "Purpose"], x: 914, w: 84 },
  ];
  const trust = [
    { i: "truck", cx: 570, tx: 591, l: ["Fast Delivery", "Across India"] },
    { i: "shield", cx: 696, tx: 718, l: ["Quality", "Assured"] },
    { i: "headset", cx: 809, tx: 830, l: ["Dedicated", "Support"] },
    { i: "package", cx: 921, tx: 941, l: ["Bulk Orders", "Available"] },
  ];
  const specs = [["Brand", "Papyrus"], ...product.specs];
  const spaces = product.spaces.map((s, i) => ({
    ...s,
    ...[{ x: 36, w: 168 }, { x: 213, w: 168 }, { x: 391, w: 164 }, { x: 564, w: 167 }][i],
  }));
  const compare = product.compare;
  const certs = [
    { i: "medical", l: ["Hygienically", "Processed"], x: 666, w: 83 },
    { i: "leaf", l: ["Skin", "Friendly"], x: 750, w: 82 },
    { i: "badge", l: ["Quality", "Assured"], x: 834, w: 80 },
    { i: "shield", l: ["Safe for", "Daily Use"], x: 917, w: 80 },
  ];
  const reviews = product.reviews.slice(0, 3).map((r, i) => ({ ...r, x: [243, 496, 750][i] }));
  const related = productRange
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (b.group === product.group) - (a.group === product.group))
    .slice(0, 3)
    .map((p, i) => ({ ...p, x: [36, 351, 666][i] }));

  return (
    <section id="product-detail" className="relative bg-white text-[#222]">

      <MobileDetail product={product} enquiry={enquiry} specs={specs} related={related} pack={pack} setPack={setPack} />

      <div className="mx-auto hidden max-w-full [--u:calc(100cqw/1024)] [container-type:inline-size] lg:block">
        <div className="relative w-full overflow-hidden" style={{ height: U(1465 + shift) }}>
        <div className="absolute inset-x-0" style={{ top: U(-71) }}>

          {/* ───── gallery ───── */}
          {gallery.length > 1 && gallery.map((src, i) => (
            <button key={src} type="button" aria-label={`Show image ${i + 1}`} aria-pressed={i === thumb} onClick={() => setThumb(i)}
              className="absolute cursor-pointer overflow-hidden bg-[#f1f1f1]"
              style={{ left: U(36), top: U(115 + i * 72), width: U(72), height: U(64), borderRadius: U(6), border: i === thumb ? `${U(2)} solid ${RED}` : "1px solid #e4e4e4" }}>
              <Img src={src} contain />
            </button>
          ))}
          <A x={gallery.length > 1 ? 121 : 36} y={115} w={gallery.length > 1 ? 406 : 491} h={418} className="overflow-hidden bg-white" style={{ borderRadius: 8, border: "1px solid #eee" }}>
            <Img src={gallery[thumb]} contain />
          </A>

          {/* ───── info ───── */}
          <T x={552} y={127} size={25.5} weight={700} color="#111" style={{ letterSpacing: "-0.01em" }}>Papyrus {product.name}</T>
          <A x={554} y={141} h={24} className="flex items-center whitespace-nowrap" style={{ fontSize: 14, gap: 9, color: "#222" }}>
            {product.highlights.map((h, i) => (
              <span key={h} className="flex items-center" style={{ gap: U(9) }}>
                {i > 0 && <span className="block bg-[#555]" style={{ width: 1, height: U(12) }} />}
                {h}
              </span>
            ))}
          </A>
          {rating && (
            <>
              <Stars x={562} y={177} size={15} step={15.8} />
              <T x={642} y={177} size={10.5} color="#222">{rating} ({reviewCount} Reviews)</T>
            </>
          )}
          <A x={555} y={192} h={26} className="flex items-center whitespace-nowrap" style={{ gap: 14 }}>
            {product.price ? (
              <>
                <span style={{ fontSize: U(24), fontWeight: 700, color: "#d8141c" }}>₹ {product.price.toFixed(2)}</span>
                {product.mrp && (
                  <>
                    <span style={{ fontSize: U(11.5), color: "#777", textDecoration: "line-through" }}>₹{product.mrp.toFixed(2)}</span>
                    <span className="text-white" style={{ background: RED, borderRadius: U(4), fontSize: U(10), fontWeight: 700, padding: `${U(3)} ${U(10)}` }}>Save {save}%</span>
                  </>
                )}
              </>
            ) : (
              <span style={{ fontSize: U(20), fontWeight: 700, color: "#d8141c" }}>Price on request</span>
            )}
          </A>
          <div className="absolute" style={{ left: U(555), top: U(221), width: U(440), fontSize: U(12), lineHeight: U(17.5) }}>
            {product.intro}
          </div>

          {/* feature tiles */}
          {features.map((f, fi) => (
            <A key={f.i + f.x} x={f.x} y={279} w={f.w} h={75} style={{ background: PINK, borderRadius: 8 }}>
              <Ico n={f.i} cx={f.w / 2} cy={20} size={28} sw={1.3} color={RED} />
              <div className="absolute inset-x-0 text-center" style={{ top: U(40), fontSize: U(10), lineHeight: U(13), color: "#222" }}>
                <span className="block">{(product.features?.[fi] ?? f.l)[0]}</span><span className="block">{(product.features?.[fi] ?? f.l)[1]}</span>
              </div>
            </A>
          ))}

          {/* pack size */}
          {product.packs.length > 0 && <T x={555} y={376} size={11.5} weight={700} color="#111">Select Pack Size</T>}
          {product.packs.map((p, i) => (
            <button key={p} type="button" aria-pressed={i === pack} onClick={() => setPack(i)}
              className="absolute cursor-pointer"
              style={{
                left: U(554 + i * 152), top: U(389), width: U(139), height: U(42), borderRadius: U(8),
                fontSize: U(11.5), fontWeight: i === pack ? 700 : 500, color: i === pack ? RED : "#333",
                background: i === pack ? "#fff5f5" : "#f3f3f3",
                border: i === pack ? `${U(1.5)} solid ${RED}` : "1px solid #e2e2e2",
              }}>
              {p}
              {i === pack && <RedCheck cx={128} cy={4} size={16} />}
            </button>
          ))}

          {/* buttons */}
          <Link href={enquiry} className="absolute flex items-center justify-center text-white"
            style={{ left: U(554), top: U(447), width: U(292), height: U(34), gap: U(8), background: RED, borderRadius: U(6), fontSize: U(12), fontWeight: 700 }}>
            Enquire Now <Ico n="arrow" size={14} sw={2.2} />
          </Link>
          <a href={company.phoneHref} className="absolute flex items-center justify-center"
            style={{ left: U(860), top: U(447), width: U(138), height: U(34), gap: U(6), border: `${U(1.5)} solid ${RED}`, borderRadius: U(6), fontSize: U(12), fontWeight: 700, color: RED }}>
            <Ico n="headset" size={15} sw={2} /> Call Us
          </a>

          {/* trust row */}
          {trust.map((t) => (
            <div key={t.i}>
              <Ico n={t.i} cx={t.cx} cy={513} size={23} sw={1.4} color={RED} />
              <T x={t.tx} y={506} size={10} lh={13} color="#333">
                <Line>{t.l[0]}</Line><span className="block text-[#555]">{t.l[1]}</span>
              </T>
            </div>
          ))}

          {/* ───── tabs ───── */}
          <A x={32} y={587} w={960} h={1} style={{ background: "#dcdcdc" }} />
          <A x={32} y={557} w={144} h={31} className="grid place-items-center text-white" style={{ background: RED, borderRadius: 6, fontSize: 11.5, fontWeight: 600 }}>Product Details</A>
          {[["Specifications", 250], ["Features", 380], ["How to Use", 500], ...(reviewCount ? [[`Reviews (${reviewCount})`, 634]] : []), ["FAQs", 751]].map(([l, c]) => (
            <T key={l} x={c - 60} w={120} y={570} size={11.5} weight={500} align="center" color="#222">{l}</T>
          ))}

          {/* ───── product details ───── */}
          <T x={39} y={616} size={15.5} weight={700} color="#111">Product Details</T>
          <T x={39} y={636} w={420} size={11} lh={15.4} color="#222" className="!whitespace-normal">
            {product.details.map((l) => <Line key={l}>{l}</Line>)}
          </T>
          {product.points.map((t, i) => {
            const y = [707, 726, 744, 762, 781][i];
            return (
              <div key={t}>
                <Ico n="check" cx={46} cy={y} size={13} sw={2.6} color={RED} />
                <T x={64} y={y} size={11} color="#222">{t}</T>
              </div>
            );
          })}

          {/* specifications card */}
          <A x={486} y={605} w={506} h={191} style={{ borderRadius: 12, background: "linear-gradient(135deg,#fdeef0 0%,#fceaec 100%)" }} />
          <Ico n="clipboard" cx={507} cy={622} size={16} sw={1.8} color={RED} />
          <T x={522} y={622} size={14.5} weight={700} color={RED}>Product Specifications</T>
          {specs.map(([k, v], i) => {
            const y = 653 + i * 20;
            return (
              <div key={k}>
                <T x={511} y={y} size={10.8} weight={700} color="#111">{k}</T>
                <T x={642} y={y} size={10.8} color="#222">{v}</T>
                {i < specs.length - 1 && <A x={499} y={y + 10} w={301} h={1} style={{ background: "#e9d6d9" }} />}
              </div>
            );
          })}
          <A x={814} y={618} w={168} h={162} className="overflow-hidden bg-[#f1f1f1]" style={{ borderRadius: 12 }}>
            <Img src={product.image} />
          </A>

          <A x={32} y={812} w={960} h={1} style={{ background: "#e6e6e6" }} />

          {/* ───── ideal for every space ───── */}
          <T x={35} y={830} size={16.5} weight={700} color="#111">Ideal For Every Space</T>
          {spaces.map((s) => (
            <div key={s.label}>
              <A x={s.x} y={849} w={s.w} h={135} className="overflow-hidden" style={{ borderRadius: 8, background: s.tint }}>
                {/* IMAGE SLOT space */}
                <Img src={s.image} />
              </A>
              <A x={s.pill[0]} y={956} w={s.pill[1]} h={22} className="flex items-center justify-center bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)]" style={{ borderRadius: 11, gap: 5 }}>
                {s.plain ? (
                  <Ico n={s.icon} size={13} sw={2} color={RED} />
                ) : (
                  <span className="grid place-items-center rounded-full text-white" style={{ width: U(14), height: U(14), background: RED, borderRadius: s.label === "Office" ? U(3) : undefined }}>
                    <Ico n={s.icon} size={9} sw={2.4} />
                  </span>
                )}
                <span style={{ fontSize: U(11), fontWeight: 700, color: "#222" }}>{s.label}</span>
              </A>
            </div>
          ))}

          {/* why choose */}
          <A x={758} y={831} w={243} h={154} className="overflow-hidden" style={{ borderRadius: 12, background: PINK }}>
            <svg viewBox="0 0 70 70" aria-hidden="true" className="absolute" style={{ right: U(2), top: U(4), width: U(70), height: U(70) }}>
              <path d="M62 6 C 40 6, 24 22, 22 46 C 44 46, 60 30, 62 6 Z" fill="#f7bcbf" opacity=".75" />
              <path d="M66 28 C 52 30, 42 40, 42 56 C 56 54, 66 44, 66 28 Z" fill="#f7bcbf" opacity=".6" />
              <path d="M22 46 C 30 38, 42 26, 58 12" stroke="#fff" strokeWidth="1" fill="none" opacity=".7" />
            </svg>
          </A>
          <T x={776} y={852} size={14} weight={700} color="#111">Why Choose</T>
          <T x={776} y={873} size={24} weight={700} color={RED}>Papyrus?</T>
          {product.why.map((t, i) => [t, 908 + i * 27]).map(([t, y]) => (
            <div key={t}>
              <RedCheck cx={786} cy={y} size={17} />
              <T x={805} y={y} size={12.2} weight={500} color="#222">{t}</T>
            </div>
          ))}

          <A x={32} y={1006} w={960} h={1} style={{ background: "#e6e6e6" }} />

          {/* ───── comparison ───── */}
          <T x={39} y={1019} size={16} weight={700} color="#111">
            Papyrus <span style={{ color: RED, fontStyle: "italic", letterSpacing: "-0.06em" }}>vs</span> Ordinary {product.name}
          </T>
          <A x={36} y={1037} w={386} h={119} className="overflow-hidden bg-white" style={{ border: "1px solid #dcdcdc", borderRadius: 4 }}>
            <div className="absolute inset-x-0 top-0" style={{ height: U(23), background: "#f0f0f0" }} />
            <div className="absolute top-0" style={{ left: U(142), width: U(128), height: U(23), background: RED }} />
            <div className="absolute flex items-center" style={{ left: U(8), top: 0, height: U(23), fontSize: U(9.5), fontWeight: 700, color: "#222" }}>Features</div>
            <div className="absolute flex items-center justify-center text-white" style={{ left: U(142), width: U(128), top: 0, height: U(23), fontSize: U(9.5), fontWeight: 700 }}>Papyrus {product.name}</div>
            <div className="absolute flex items-center justify-center" style={{ left: U(270), width: U(116), top: 0, height: U(23), fontSize: U(9.5), fontWeight: 700, color: "#222" }}>Ordinary</div>
            {compare.map((c, i) => {
              const top = 23 + i * 19.2;
              return (
                <div key={c}>
                  <div className="absolute inset-x-0" style={{ top: U(top), height: U(19.2), background: i % 2 ? "#f4f4f4" : "#fff" }} />
                  <div className="absolute flex items-center" style={{ left: U(14), top: U(top), height: U(19.2), fontSize: U(9.6), color: "#222" }}>{c}</div>
                  <Ico n="check" cx={208} cy={top + 9.6} size={11} sw={2.8} color={RED} />
                  {i === 4
                    ? <Ico n="check" cx={330} cy={top + 9.6} size={11} sw={2.8} color={RED} />
                    : <Ico n="x" cx={330} cy={top + 9.6} size={9} sw={2.4} color="#777" />}
                </div>
              );
            })}
          </A>
          <A x={439} y={1031} w={200} h={125} className="overflow-hidden" style={{ borderRadius: 8, background: "linear-gradient(135deg,#f3c4c6,#fbe2e2)" }}>
            {/* IMAGE SLOT compare */}
            <Img src={product.image} />
          </A>

          {/* certifications */}
          <T x={669} y={1034} size={15.6} weight={700} color="#111">Certifications & Trust</T>
          {certs.map((c, i) => (
            <A key={c.i + c.x} x={c.x} y={1054} w={c.w} h={90} style={{ background: PINK, borderRadius: 6 }}>
              <Ico n={c.i} cx={c.w / 2} cy={28} size={30} sw={1.3} color={RED} />
              <div className="absolute inset-x-0 text-center" style={{ top: U(48), fontSize: U(10.3), lineHeight: U(14), fontWeight: 500, color: "#222" }}>
                <span className="block">{(product.certs[i] ?? c.l)[0]}</span><span className="block">{(product.certs[i] ?? c.l)[1]}</span>
              </div>
            </A>
          ))}

          <A x={32} y={1168} w={960} h={1} style={{ background: "#e6e6e6" }} />

          {/* ───── reviews (only when the product has real ones) ───── */}
          {reviewCount > 0 && (
            <>
              <T x={32} y={1184} size={16} weight={700} color="#111">Customer Reviews ({reviewCount})</T>
              <A x={36} y={1206} w={164} h={73} style={{ background: PINK, borderRadius: 8 }} />
              <T x={63} y={1227} size={26} weight={700} color="#111">{rating}</T>
              <T x={108} y={1230} size={13} color="#333">/5</T>
              <T x={63} y={1262} size={11} weight={500} color="#222">Based on {reviewCount} reviews</T>
              {reviews.map((r) => (
                <A key={r.name} x={r.x} y={1207} w={r.w ?? 236} h={70} className="overflow-hidden bg-white" style={{ borderRadius: 8, border: "1px solid #e8e8e8", padding: 8, fontSize: 8.5 }}>
                  <strong className="block">{r.name} · {r.rating}/5</strong>
                  <span className="text-[#555]">{r.text}</span>
                </A>
              ))}
              <A x={32} y={1293} w={960} h={1} style={{ background: "#e6e6e6" }} />
            </>
          )}

          <div className="absolute inset-x-0 top-0" style={{ transform: `translateY(${U(shift)})`, height: 0 }}>
          {/* ───── you may also like ───── */}
          <T x={33} y={1309} size={15.5} weight={700} color="#111">You May Also Like</T>
          {related.map((r) => (
            <Link key={r.id} href={`/products/${r.id}`} className="absolute flex items-center bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
              style={{ left: U(r.x), top: U(1326), width: U(304), height: U(95), gap: U(12), padding: U(10), borderRadius: U(10), border: "1px solid #e8e8e8" }}>
              <img src={r.image} alt="" className="object-cover" style={{ width: U(112), height: U(74), borderRadius: U(6) }} />
              <span>
                <span className="block" style={{ fontSize: U(10.3), fontWeight: 700, color: "#111" }}>Papyrus {r.name}</span>
                <span className="inline-flex items-center text-white" style={{ marginTop: U(8), background: RED, borderRadius: U(4), gap: U(4), padding: `${U(3)} ${U(8)}`, fontSize: U(8.5), fontWeight: 700 }}>
                  View Product <Ico n="arrow" size={8} sw={2.6} />
                </span>
              </span>
            </Link>
          ))}

          {/* ───── bottom banner ───── */}
          <A x={0} y={1447} w={1024} h={89} className="overflow-hidden bg-[#adc7a2]">
            <svg viewBox="0 0 1024 89" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
              <path d="M690 0 C 790 4, 860 30, 1024 14 L1024 0 Z" fill="#fff" opacity=".95" />
              <path d="M720 6 C 820 14, 900 34, 1024 28 L1024 14 C 870 30, 800 6, 720 6Z" fill="#fff" opacity=".12" />
              {/* left leaves */}
              <g fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2">
                <path d="M4 40 C 20 44, 34 60, 30 86 C 12 80, 2 62, 4 40Z" />
                <path d="M30 60 C 46 62, 56 74, 54 89 C 38 86, 30 76, 30 60Z" />
              </g>
              {/* right leaves */}
              <g fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2">
                <path d="M1022 46 C 1004 52, 992 68, 996 89 C 1012 82, 1022 66, 1022 46Z" />
                <path d="M996 66 C 982 68, 972 78, 974 89 C 988 86, 996 78, 996 66Z" />
              </g>
            </svg>
          </A>
          <T x={99} y={1480} size={22.5} lh={28} weight={700} color="#fff">
            <Line>Bring Home Everyday</Line>
            <Line>Softness & Hygiene</Line>
          </T>
          <Link href={enquiry} className="absolute flex items-center justify-center bg-white"
            style={{ left: U(732), top: U(1478), width: U(157), height: U(36), borderRadius: U(18), gap: U(8), fontSize: U(14.5), fontWeight: 700, color: RED }}>
            Order Now <Ico n="arrow" size={15} sw={2.4} color={RED} />
          </Link>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
/* Stacked layout for phones and tablets (the artboard above is too small to read there). */
function MobileDetail({ product, enquiry, specs, related, pack, setPack }) {
  return (
    <div className="space-y-6 px-5 py-6 text-base lg:hidden">
     
      <img src={product.gallery[0]} alt={`Papyrus ${product.name}`} className="w-full rounded-xl object-contain" />
      <div>
        <h1 className="text-3xl font-bold">Papyrus {product.name}</h1>
        <p className="mt-2 text-xl font-bold" style={{ color: RED }}>
          {product.price ? `₹ ${product.price.toFixed(2)}` : "Price on request"}
        </p>
        <p className="mt-3 leading-relaxed">{product.intro}</p>
      </div>
      {product.packs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.packs.map((p, i) => (
            <button key={p} type="button" aria-pressed={i === pack} onClick={() => setPack(i)}
              className="rounded-lg border px-4 py-2 text-sm" style={i === pack ? { borderColor: RED, color: RED } : undefined}>
              {p}
            </button>
          ))}
        </div>
      )}
      <div className="flex gap-3">
        <Link href={enquiry} className="flex-1 rounded-md py-3 text-center font-bold text-white" style={{ background: RED }}>Enquire Now</Link>
        <a href={company.phoneHref} className="rounded-md border px-5 py-3 font-bold" style={{ borderColor: RED, color: RED }}>Call Us</a>
      </div>
      <ul className="list-disc space-y-1 pl-5">{product.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <dl className="rounded-xl p-4 text-sm" style={{ background: PINK }}>
        {specs.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-1.5"><dt className="font-bold">{k}</dt><dd className="text-right">{v}</dd></div>
        ))}
      </dl>
      <div>
        <h2 className="text-xl font-bold">You May Also Like</h2>
        <ul className="mt-3 grid grid-cols-3 gap-3 text-center text-sm">
          {related.map((r) => (
            <li key={r.id}>
              <Link href={`/products/${r.id}`}>
                <img src={r.image} alt="" className="aspect-square w-full rounded-lg object-cover" />
                {r.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
