"use client";


const RED = "#d9141c";
const PINK = "#fdeeee";
const GOLD = "#f5b400";

const IMG = {
  main: "/images/product/main.jpg",
  thumbs: [
    "/images/product/thumb-1.jpg",
    "/images/product/thumb-2.jpg",
    "/images/product/thumb-3.jpg",
    "/images/product/thumb-4.jpg",
    "/images/product/thumb-5.jpg",
  ],
  texture: "/images/product/texture.jpg",
  spaces: [
    "/images/spaces/home.jpg",
    "/images/spaces/office.jpg",
    "/images/spaces/travel.jpg",
    "/images/spaces/daily-use.jpg",
  ],
  compare: "/images/product/compare.jpg",
  avatars: ["/images/people/rohit.jpg", "/images/people/priya.jpg", "/images/people/amit.jpg"],
  related: ["/images/related/kitchen-towel.png", "/images/related/napkins.png", "/images/related/foil.png"],
  banner: "/images/product/banner-box.png",
};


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

/* ───────────────────────── page ───────────────────────── */

export default function ProductDetail() {
  const features = [
    { i: "feather", l: ["Ultra Soft", "Touch"], x: 554, w: 80 },
    { i: "droplet", l: ["Highly", "Absorbent"], x: 643, w: 80 },
    { i: "layers", l: ["Strong &", "Durable"], x: 734, w: 80 },
    { i: "shield", l: ["Hygienic", "& Safe"], x: 824, w: 80 },
    { i: "leaf", l: ["Multi", "Purpose"], x: 914, w: 84 },
  ];
  const packs = [
    { x: 554, w: 139, a: "200 Pulls", b: "(Single Box)", on: true },
    { x: 705, w: 141, a: "Pack of 3", b: "(200 Pulls Each)" },
    { x: 858, w: 140, a: "Pack of 6", b: "(200 Pulls Each)" },
  ];
  const trust = [
    { i: "truck", cx: 570, tx: 591, l: ["Fast Delivery", "Across India"] },
    { i: "shield", cx: 696, tx: 718, l: ["Secure", "Payments"] },
    { i: "headset", cx: 809, tx: 830, l: ["Dedicated", "Support"] },
    { i: "package", cx: 921, tx: 941, l: ["Bulk Orders", "Available"] },
  ];
  const specs = [
    ["Brand", "Papyrus"], ["Product Type", "Facial Tissue"], ["Material", "Premium Quality Tissue"],
    ["Ply", "2 Ply"], ["Pulls per Box", "200 Pulls"], ["Box Dimensions", "Approx. 22 cm × 11 cm × 8 cm"],
    ["Ideal For", "Home, Office, Travel, Daily Use"],
  ];
  const spaces = [
    { x: 36, w: 168, label: "Home", icon: "house", plain: true, pill: [82, 82], tint: "#cfc4b2" },
    { x: 213, w: 168, label: "Office", icon: "monitor", pill: [258, 82], tint: "#c9d3c9" },
    { x: 391, w: 164, label: "Travel", icon: "car", pill: [435, 82], tint: "#8a8478" },
    { x: 564, w: 167, label: "Daily Use", icon: "shield", pill: [603, 89], tint: "#e3d9c9" },
  ];
  const compare = ["Soft & Gentle on Skin", "High Absorbency", "Strong & Tear-Resistant", "Hygienic Packaging", "Multi-Purpose Use"];
  const certs = [
    { i: "medical", l: ["Hygienically", "Processed"], x: 666, w: 83 },
    { i: "leaf", l: ["Skin", "Friendly"], x: 750, w: 82 },
    { i: "badge", l: ["Quality", "Assured"], x: 834, w: 80 },
    { i: "shield", l: ["Safe for", "Daily Use"], x: 917, w: 80 },
  ];
  const reviews = [
    { x: 243, w: 233, nx: 304, tx: 304, name: "Rohit Mehta", text: ["Super soft and highly absorbent. Perfect", "for daily use at home."] },
    { x: 496, w: 234, nx: 558, tx: 558, name: "Priya Sharma", text: ["Gentle on skin and great quality. I keep", "it at my office desk."] },
    { x: 750, w: 236, nx: 814, tx: 811, name: "Amit Verma", text: ["Very useful and hygienic. Value for money!"] },
  ];
  const related = [
    { x: 36, w: 286, ix: 59, iw: 112, tx: 190, ty: 1343, name: "Papyrus Kitchen Towel", bx: 190 },
    { x: 335, w: 292, ix: 357, iw: 110, tx: 495, ty: 1342, name: "Papyrus Napkins", bx: 492 },
    { x: 641, w: 298, ix: 653, iw: 133, tx: 803, ty: 1342, name: "Papyrus Aluminium Foil", bx: 803 },
  ];

  return (
    <section id="product-detail" className="relative bg-white font-['Inter',system-ui,sans-serif] text-[#222]">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:ital,wght@1,800&display=swap');`}</style>

      <div className="mx-auto max-w-[1600px] [--u:calc(100cqw/1024)] [container-type:inline-size]">
        <div className="relative w-full overflow-hidden" style={{ height: U(1536) }}>

          {/* ───── top red bar ───── */}
          <A x={0} y={0} w={1024} h={24} style={{ background: RED }} />
          <Ico n="check" cx={41} cy={12} size={10} color="#fff" sw={2.6} />
          <T x={51} y={12} size={9.5} weight={500} color="#fff">Premium Tissue Solutions for Home, Office & Business</T>
          <A x={600} y={0} w={392} h={24} className="flex items-center justify-end text-white" style={{ gap: 13, fontSize: 8.2, fontWeight: 500 }}>
            <span className="flex items-center whitespace-nowrap" style={{ gap: 5 }}><Ico n="truck" size={11} />Fast Delivery Across India</span>
            <span className="block bg-white/80" style={{ width: 1, height: 12 }} />
            <span className="flex items-center whitespace-nowrap" style={{ gap: 5 }}><Ico n="package" size={11} />Bulk Orders</span>
            <span className="block bg-white/80" style={{ width: 1, height: 12 }} />
            <span className="flex items-center whitespace-nowrap" style={{ gap: 5 }}><Ico n="shield" size={11} />Secure Payments</span>
          </A>

          {/* ───── header ───── */}
          <A x={0} y={24} w={1024} h={47} style={{ borderBottom: "1px solid #e6e6e6" }} />
          {/* logo */}
          <A x={38} y={33} w={30} h={30} className="grid place-items-center rounded-full" style={{ border: `${2.4 * 1}px solid ${RED}`, borderWidth: 0 }}>
            <span className="grid h-full w-full place-items-center rounded-full font-['Poppins',sans-serif] font-extrabold italic" style={{ color: RED, fontSize: U(15), boxShadow: `inset 0 0 0 ${U(2.4)} ${RED}` }}>M</span>
          </A>
          <T x={73} y={48} size={21} weight={800} color={RED} className="font-['Poppins',sans-serif] italic" style={{ letterSpacing: "-0.02em" }}>PAPYRUS</T>
          <T x={160} y={39} size={6} weight={700} color={RED}>®</T>
          {/* nav */}
          <T x={352} y={47} size={11.5} weight={500}>Home</T>
          <T x={411} y={47} size={11.5} weight={500}>Products</T>
          <Ico n="down" cx={465} cy={48} size={9} sw={2.2} color="#222" />
          <T x={495} y={47} size={11.5} weight={500}>About Us</T>
          <T x={572} y={47} size={11.5} weight={500}>Blog</T>
          <T x={624} y={47} size={11.5} weight={500}>Contact Us</T>
          {/* header icons */}
          <Ico n="search" cx={880} cy={47} size={19} sw={1.7} color="#222" />
          <Ico n="user" cx={913} cy={47} size={19} sw={1.7} color="#222" />
          <Ico n="heart" cx={945} cy={47} size={19} sw={1.7} color="#222" />
          <Ico n="cart" cx={980} cy={48} size={19} sw={1.7} color="#222" />
          <A x={986} y={34} w={12} h={12} className="grid place-items-center rounded-full text-white" style={{ background: RED, fontSize: 7.5, fontWeight: 700 }}>0</A>

          {/* ───── breadcrumb ───── */}
          <A x={36} y={80} h={18} className="flex items-center whitespace-nowrap text-[#555]" style={{ fontSize: 9.5, gap: 9 }}>
            <span>Home</span><Ico n="right" size={8} sw={2} />
            <span>Products</span><Ico n="right" size={8} sw={2} />
            <span>Facial Tissue</span><Ico n="right" size={8} sw={2} />
            <span style={{ color: RED, fontWeight: 500 }}>Papyrus Facial Tissue</span>
          </A>

          {/* ───── gallery ───── */}
          <Ico n="up" cx={72} cy={115} size={14} sw={2.2} color="#222" />
          {[127, 196, 264, 336, 409].map((y, i) => (
            <A key={i} x={36} y={y} w={72} h={64} className="overflow-hidden bg-[#f1f1f1]"
              style={{ borderRadius: 6, border: i === 0 ? `${U(2)} solid ${RED}` : "1px solid #e4e4e4" }}>
              {/* IMAGE SLOT thumb */}
              <Img src={IMG.thumbs[i]} />
            </A>
          ))}
          <Ico n="down" cx={72} cy={487} size={14} sw={2.2} color="#222" />
          <A x={121} y={115} w={406} h={418} className="overflow-hidden bg-[#ececea]" style={{ borderRadius: 8 }}>
            {/* IMAGE SLOT main */}
            <Img src={IMG.main} />
          </A>

          {/* ───── info ───── */}
          <T x={552} y={127} size={25.5} weight={700} color="#111" style={{ letterSpacing: "-0.01em" }}>Papyrus Facial Tissue</T>
          <A x={554} y={141} h={24} className="flex items-center whitespace-nowrap" style={{ fontSize: 14, gap: 9, color: "#222" }}>
            <span>Ultra Soft</span><span className="block bg-[#555]" style={{ width: 1, height: 12 }} />
            <span>Skin Friendly</span><span className="block bg-[#555]" style={{ width: 1, height: 12 }} />
            <span>Hygienic & Safe</span>
          </A>
          <Stars x={562} y={177} size={15} step={15.8} />
          <T x={642} y={177} size={10.5} color="#222">4.8 (128 Reviews)</T>
          <T x={555} y={205} size={24} weight={700} color="#d8141c">₹ 145.00</T>
          <T x={657} y={205} size={11.5} color="#777" style={{ textDecoration: "line-through" }}>₹160.00</T>
          <A x={724} y={194} w={64} h={21} className="grid place-items-center text-white" style={{ background: RED, borderRadius: 4, fontSize: 10, fontWeight: 700 }}>Save 9%</A>
          <T x={555} y={229} size={12} lh={17.5} color="#222">
            <Line>Experience everyday comfort with Papyrus Facial Tissue.  Made from</Line>
            <Line>premium quality material, it is ultra soft, gentle on skin, and ideal for home,</Line>
            <Line>office, travel and daily use.</Line>
          </T>

          {/* feature tiles */}
          {features.map((f) => (
            <A key={f.i + f.x} x={f.x} y={279} w={f.w} h={75} style={{ background: PINK, borderRadius: 8 }}>
              <Ico n={f.i} cx={f.w / 2} cy={20} size={28} sw={1.3} color={RED} />
              <div className="absolute inset-x-0 text-center" style={{ top: U(40), fontSize: U(10), lineHeight: U(13), color: "#222" }}>
                <span className="block">{f.l[0]}</span><span className="block">{f.l[1]}</span>
              </div>
            </A>
          ))}

          {/* pack size */}
          <T x={555} y={376} size={11.5} weight={700} color="#111">Select Pack Size</T>
          {packs.map((p) => (
            <A key={p.a} x={p.x} y={389} w={p.w} h={42}
              style={{
                borderRadius: 8, textAlign: "center",
                background: p.on ? "#fff5f5" : "#f3f3f3",
                border: p.on ? `${U(1.5)} solid ${RED}` : "1px solid #e2e2e2",
              }}>
              <div className="absolute inset-x-0" style={{ top: U(7), fontSize: U(11.5), lineHeight: U(14), fontWeight: p.on ? 700 : 500, color: p.on ? RED : "#333" }}>{p.a}</div>
              <div className="absolute inset-x-0" style={{ top: U(21.5), fontSize: U(10.3), lineHeight: U(13), color: p.on ? RED : "#666" }}>{p.b}</div>
              {p.on && <RedCheck cx={p.w - 11} cy={4} size={16} />}
            </A>
          ))}

          {/* qty + buttons */}
          <A x={554} y={447} w={96} h={34} style={{ border: "1px solid #cfcfcf", borderRadius: 6 }} />
          <Ico n="minus" cx={571} cy={464} size={12} sw={2} color="#222" />
          <T x={598} y={464} w={8} size={12} weight={500} align="center" color="#111">1</T>
          <Ico n="plus" cx={632} cy={464} size={12} sw={2} color="#222" />
          <A x={666} y={447} w={180} h={34} style={{ background: RED, borderRadius: 6 }} />
          <Ico n="cart" cx={720} cy={464} size={16} sw={2} color="#fff" />
          <T x={738} y={464} size={12} weight={700} color="#fff">Add to Cart</T>
          <A x={860} y={447} w={138} h={34} style={{ border: `${U(1.5)} solid ${RED}`, borderRadius: 6 }} />
          <Ico n="bolt" cx={903} cy={464} size={16} sw={2} color={RED} />
          <T x={918} y={464} size={12} weight={700} color={RED}>Buy Now</T>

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
          {[["Specifications", 250], ["Features", 380], ["How to Use", 500], ["Reviews (128)", 634], ["FAQs", 751]].map(([l, c]) => (
            <T key={l} x={c - 60} w={120} y={570} size={11.5} weight={500} align="center" color="#222">{l}</T>
          ))}

          {/* ───── product details ───── */}
          <T x={39} y={616} size={15.5} weight={700} color="#111">Product Details</T>
          <T x={39} y={636} size={11} lh={15.4} color="#222">
            <Line>Papyrus Facial Tissue is designed to bring softness, strength, and hygiene</Line>
            <Line>together in one essential product. With its gentle texture and high absorbency,</Line>
            <Line>it offers a refreshing and comfortable experience for everyday use.</Line>
            <Line>Perfect for home, office, travel, and on-the-go needs.</Line>
          </T>
          {["Made from premium quality tissue", "Soft, smooth, and gentle on skin", "High absorbency for effective use", "Hygienically packed for everyday safety", "Convenient and multipurpose use"].map((t, i) => {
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
            {/* IMAGE SLOT texture */}
            <Img src={IMG.texture} />
            <div className="absolute bottom-0 right-0 flex flex-col items-center justify-center text-white"
              style={{ width: U(76), height: U(38), background: RED, borderTopLeftRadius: U(6) }}>
              <span style={{ fontSize: U(13.5), fontWeight: 700, lineHeight: U(15) }}>2 Ply</span>
              <span style={{ fontSize: U(10), lineHeight: U(12) }}>Extra Soft</span>
            </div>
          </A>

          <A x={32} y={812} w={960} h={1} style={{ background: "#e6e6e6" }} />

          {/* ───── ideal for every space ───── */}
          <T x={35} y={830} size={16.5} weight={700} color="#111">Ideal For Every Space</T>
          {spaces.map((s) => (
            <div key={s.label}>
              <A x={s.x} y={849} w={s.w} h={135} className="overflow-hidden" style={{ borderRadius: 8, background: s.tint }}>
                {/* IMAGE SLOT space */}
                <Img src={IMG.spaces[spaces.indexOf(s)]} />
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
          {[["Softness you can feel", 908], ["Strength you can trust", 936], ["Hygiene for your family", 962]].map(([t, y]) => (
            <div key={t}>
              <RedCheck cx={786} cy={y} size={17} />
              <T x={805} y={y} size={12.2} weight={500} color="#222">{t}</T>
            </div>
          ))}

          <A x={32} y={1006} w={960} h={1} style={{ background: "#e6e6e6" }} />

          {/* ───── comparison ───── */}
          <T x={39} y={1019} size={16} weight={700} color="#111">
            Papyrus <span style={{ color: RED, fontStyle: "italic", letterSpacing: "-0.06em" }}>vs</span> Ordinary Facial Tissue
          </T>
          <A x={36} y={1037} w={386} h={119} className="overflow-hidden bg-white" style={{ border: "1px solid #dcdcdc", borderRadius: 4 }}>
            <div className="absolute inset-x-0 top-0" style={{ height: U(23), background: "#f0f0f0" }} />
            <div className="absolute top-0" style={{ left: U(142), width: U(128), height: U(23), background: RED }} />
            <div className="absolute flex items-center" style={{ left: U(8), top: 0, height: U(23), fontSize: U(9.5), fontWeight: 700, color: "#222" }}>Features</div>
            <div className="absolute flex items-center justify-center text-white" style={{ left: U(142), width: U(128), top: 0, height: U(23), fontSize: U(9.5), fontWeight: 700 }}>Papyrus Facial Tissue</div>
            <div className="absolute flex items-center justify-center" style={{ left: U(270), width: U(116), top: 0, height: U(23), fontSize: U(9.5), fontWeight: 700, color: "#222" }}>Ordinary Tissue</div>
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
            <Img src={IMG.compare} />
          </A>

          {/* certifications */}
          <T x={669} y={1034} size={15.6} weight={700} color="#111">Certifications & Trust</T>
          {certs.map((c) => (
            <A key={c.i + c.x} x={c.x} y={1054} w={c.w} h={90} style={{ background: PINK, borderRadius: 6 }}>
              <Ico n={c.i} cx={c.w / 2} cy={28} size={30} sw={1.3} color={RED} />
              <div className="absolute inset-x-0 text-center" style={{ top: U(48), fontSize: U(10.3), lineHeight: U(14), fontWeight: 500, color: "#222" }}>
                <span className="block">{c.l[0]}</span><span className="block">{c.l[1]}</span>
              </div>
            </A>
          ))}

          <A x={32} y={1168} w={960} h={1} style={{ background: "#e6e6e6" }} />

          {/* ───── reviews ───── */}
          <T x={32} y={1184} size={16} weight={700} color="#111">Customer Reviews (128)</T>
          <T x={880} y={1187} w={96} size={10.5} weight={500} color={RED} align="right">View All Reviews</T>
          <Ico n="arrow" cx={987} cy={1187} size={11} sw={2.2} color={RED} />

          <A x={36} y={1206} w={164} h={73} style={{ background: PINK, borderRadius: 8 }} />
          <T x={63} y={1227} size={26} weight={700} color="#111">4.8</T>
          <T x={108} y={1230} size={13} color="#333">/5</T>
          <Stars x={71} y={1249} size={16} step={17.4} />
          <T x={63} y={1266} size={11} weight={500} color="#222">Based on 128 reviews</T>
          <A x={222} y={1210} w={1} h={65} style={{ background: "#dcdcdc" }} />

          {reviews.map((r, i) => (
            <div key={r.name}>
              <A x={r.x} y={1207} w={r.w} h={67} className="bg-white shadow-[0_1px_4px_rgba(0,0,0,0.1)]" style={{ borderRadius: 8, border: "1px solid #e8e8e8" }} />
              <A x={r.x + 14} y={1212} w={32} h={32} className="overflow-hidden rounded-full bg-[#ddd]">
                {/* IMAGE SLOT avatar */}
                <Img src={IMG.avatars[i]} />
              </A>
              <T x={r.nx} y={1221} size={9.2} weight={700} color="#111">{r.name}</T>
              <Stars x={r.nx + 4.5} y={1234} size={9.5} step={10.2} />
              <T x={r.tx} y={1248} size={8.2} lh={12} color="#555">
                {r.text.map((l) => <Line key={l}>{l}</Line>)}
              </T>
            </div>
          ))}

          <A x={32} y={1293} w={960} h={1} style={{ background: "#e6e6e6" }} />

          {/* ───── you may also like ───── */}
          <T x={33} y={1309} size={15.5} weight={700} color="#111">You May Also Like</T>
          {related.map((r, i) => (
            <div key={r.name}>
              <A x={r.x} y={1326} w={r.w} h={95} className="bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]" style={{ borderRadius: 10, border: "1px solid #e8e8e8" }} />
              <A x={r.ix} y={1337} w={r.iw} h={74}>
                {/* IMAGE SLOT related */}
                <Img src={IMG.related[i]} contain />
              </A>
              <T x={r.tx} y={r.ty} size={10.3} weight={700} color="#111">{r.name}</T>
              <A x={r.bx} y={1379} w={86} h={18} className="flex items-center justify-center text-white" style={{ background: RED, borderRadius: 4, gap: 4, fontSize: 8.5, fontWeight: 700 }}>
                View Product <Ico n="arrow" size={8} sw={2.6} />
              </A>
            </div>
          ))}
          <A x={951} y={1358} w={20} h={20} className="grid place-items-center" style={{ border: "1px solid #cfcfcf", borderRadius: 4 }}>
            <Ico n="left" size={12} sw={2.2} color="#333" />
          </A>
          <A x={977} y={1358} w={20} h={20} className="grid place-items-center" style={{ border: `1px solid ${RED}`, borderRadius: 4 }}>
            <Ico n="right" size={12} sw={2.2} color={RED} />
          </A>

          {/* ───── bottom banner ───── */}
          <A x={0} y={1447} w={1024} h={89} className="overflow-hidden" style={{ background: "linear-gradient(90deg,#c8111a 0%,#df151d 45%,#cf121b 100%)" }}>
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
          <A x={418} y={1418} w={185} h={118}>
            {/* IMAGE SLOT banner product */}
            <Img src={IMG.banner} contain />
          </A>
          <A x={732} y={1478} w={157} h={36} className="flex items-center justify-center bg-white" style={{ borderRadius: 18, gap: 8, fontSize: 14.5, fontWeight: 700, color: RED }}>
            Order Now <Ico n="arrow" size={15} sw={2.4} color={RED} />
          </A>
        </div>
      </div>
    </section>
  );
}