"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight, BadgeCheck, Check, CirclePlus, ClipboardList, Droplet, Feather, Headset,
  House, Layers, Leaf, Monitor, Package, ShieldCheck, Star, Truck, X,
} from "lucide-react";
import { company, enquiryHref, productRange } from "@/data/products";

// icon names used in data/products.js
const SPACE_ICONS = { house: House, monitor: Monitor, package: Package, medical: CirclePlus, shield: ShieldCheck };

const FEATURES = [
  { Icon: Feather, label: ["Ultra Soft", "Touch"], box: "ax-554 aw-80" },
  { Icon: Droplet, label: ["Highly", "Absorbent"], box: "ax-643 aw-80" },
  { Icon: Layers, label: ["Strong &", "Durable"], box: "ax-734 aw-80" },
  { Icon: ShieldCheck, label: ["Hygienic", "& Safe"], box: "ax-824 aw-80" },
  { Icon: Leaf, label: ["Multi", "Purpose"], box: "ax-914 aw-84", width: 84 },
];
const TRUST = [
  { Icon: Truck, label: ["Fast Delivery", "Across India"], box: "ax-554 aw-118", icon: "absolute ax-558.5 ay-501.5 aw-23 ah-23", text: "absolute whitespace-nowrap ax-591 ay-499.5 fs-10 lh-13" },
  { Icon: ShieldCheck, label: ["Quality", "Assured"], box: "ax-676 aw-108", icon: "absolute ax-684.5 ay-501.5 aw-23 ah-23", text: "absolute whitespace-nowrap ax-718 ay-499.5 fs-10 lh-13" },
  { Icon: Headset, label: ["Dedicated", "Support"], box: "ax-788 aw-108", icon: "absolute ax-797.5 ay-501.5 aw-23 ah-23", text: "absolute whitespace-nowrap ax-830 ay-499.5 fs-10 lh-13" },
  { Icon: Package, label: ["Bulk Orders", "Available"], box: "ax-900 aw-104", icon: "absolute ax-909.5 ay-501.5 aw-23 ah-23", text: "absolute whitespace-nowrap ax-941 ay-499.5 fs-10 lh-13" },
];
const CERTS = [
  { Icon: CirclePlus, box: "ax-666 aw-83", width: 83 },
  { Icon: Leaf, box: "ax-750 aw-82", width: 82 },
  { Icon: BadgeCheck, box: "ax-834 aw-80", width: 80 },
  { Icon: ShieldCheck, box: "ax-917 aw-80", width: 80 },
];
const SPACE_BOXES = ["ax-36 aw-168", "ax-213 aw-168", "ax-391 aw-164", "ax-564 aw-167"];
const REVIEW_X = ["ax-243", "ax-496", "ax-750"];
const RELATED_X = ["ax-36", "ax-351", "ax-666"];

// image that hides itself if the file is missing
function Img({ src, contain = false }) {
  return (
    <img
      src={src}
      alt=""
      onError={(e) => (e.currentTarget.style.display = "none")}
      className={`absolute inset-0 h-full w-full ${contain ? "object-cover" : "object-cover"}`}
    />
  );
}

// red circle with a white tick; `className` places and sizes it
const RedCheck = ({ className, tick }) => (
  <span className={`absolute grid place-items-center rounded-full bg-[#c8141c] text-white ${className}`}>
    <Check className={`shrink-0 ${tick}`} strokeWidth={3} />
  </span>
);

const Divider = ({ className }) => <div className={`absolute ax-32 aw-960 ah-1 bg-[#e6e6e6] ${className}`} />;

export default function ProductDetail({ product }) {
  const router = useRouter();
  const [pack, setPack] = useState(0);
  const [thumb, setThumb] = useState(0);
  const gallery = product.gallery.slice(0, 5);
  const enquiry = enquiryHref(product, product.packs[pack]);
  const reviewCount = product.reviews.length;
  const rating = reviewCount ? (product.reviews.reduce((t, r) => t + r.rating, 0) / reviewCount).toFixed(1) : null;
  const save = product.mrp ? Math.round((1 - product.price / product.mrp) * 100) : 0;
  const specs = [["Brand", "Papyrus"], ...product.specs];
  const related = productRange
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (b.group === product.group) - (a.group === product.group))
    .slice(0, 3);
  const [activeTab, setActiveTab] = useState("details");
  const tabs = [
    { id: "details", label: "Product Details", box: "ax-32 aw-144" },
    { id: "specifications", label: "Specifications", box: "ax-190 aw-120" },
    { id: "features", label: "Features", box: "ax-320 aw-120" },
    { id: "how-to-use", label: "How to Use", box: "ax-440 aw-120" }, // no content yet
    ...(reviewCount ? [{ id: "reviews", label: `Reviews (${reviewCount})`, box: "ax-574 aw-120" }] : []),
    { id: "faqs", label: "FAQs", box: "ax-691 aw-120" },
  ];

  // scroll to the tab's section; FAQs live on the home page
  const openTab = (id) => {
    if (id === "faqs") return router.push("/#faq");
    setActiveTab(id);
    const top = document.getElementById(`pd-${id}`).getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - 90 });
  };

  return (
    <section id="product-detail" className="relative bg-white text-[#222]">
      <MobileDetail product={product} enquiry={enquiry} specs={specs} related={related} pack={pack} setPack={setPack} />

      <div className="artboard mx-auto hidden max-w-full lg:block">
        <div className={`relative w-full overflow-hidden ${reviewCount ? "ah-1465" : "ah-1340"}`}>
        <div className="absolute inset-x-0 ay-[-71]">

          {/* ───── gallery ───── */}
          {gallery.length > 1 && gallery.map((src, i) => (
            <button key={src} type="button" aria-label={`Show image ${i + 1}`} aria-pressed={i === thumb} onClick={() => setThumb(i)}
              style={{ "--y": 115 + i * 72 }}
              className={`absolute cursor-pointer overflow-hidden bg-[#f1f1f1] ax-36 ay-(--y) aw-72 ah-64 br-6 ${i === thumb ? "bw-2 border-brand" : "border border-[#e4e4e4]"}`}>
              <Img src={src} contain />
            </button>
          ))}
          <div className={`absolute overflow-hidden border border-[#eee] bg-white ay-115 ah-418 br-8 ${gallery.length > 1 ? "ax-121 aw-406" : "ax-36 aw-491"}`}>
            <Img src={gallery[thumb]} contain />
          </div>

          {/* ───── info ───── */}
          <div className="absolute whitespace-nowrap ax-552 ay-[110.4] fs-25.5 lh-[33.2] font-bold tracking-[-0.01em] text-[#111]">Papyrus {product.name}</div>
          <div className="absolute flex items-center whitespace-nowrap ax-554 ay-141 ah-24 fs-14 gp-9">
            {product.highlights.map((h, i) => (
              <span key={h} className="flex items-center gp-9">
                {i > 0 && <span className="block bg-[#555] aw-1 ah-12" />}
                {h}
              </span>
            ))}
          </div>
          {rating && (
            <>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} style={{ "--x": 554.5 + i * 15.8 }} className="absolute fill-[#f5b400] ax-(--x) ay-169.5 aw-15 ah-15" strokeWidth={0} />
              ))}
              <div className="absolute whitespace-nowrap ax-642 ay-[170.15] fs-10.5 lh-[13.7]">{rating} ({reviewCount} Reviews)</div>
            </>
          )}
          <div className="absolute flex items-center whitespace-nowrap ax-555 ay-192 ah-26 gp-14">
            {product.price ? (
              <>
                <span className="font-bold text-[#d8141c] fs-24">₹ {product.price.toFixed(2)}</span>
                {product.mrp && (
                  <>
                    <span className="text-[#777] line-through fs-11.5">₹{product.mrp.toFixed(2)}</span>
                    <span className="bg-brand font-bold text-white br-4 fs-10 apx-10 apy-3">Save {save}%</span>
                  </>
                )}
              </>
            ) : (
              <span className="font-bold text-[#d8141c] fs-20">Price on request</span>
            )}
          </div>
          <div className="absolute ax-555 ay-221 aw-440 fs-12 lh-17.5">{product.intro}</div>

          {/* feature tiles */}
          {FEATURES.map(({ Icon, label, box, width = 80 }, i) => {
            const [first, second] = product.features?.[i] ?? label;
            return (
              <div key={box} style={{ "--x": width / 2 - 14 }} className={`absolute bg-brand-soft ay-350 ah-75 br-8 ${box}`}>
                <Icon className="absolute text-brand ax-(--x) ay-6 aw-28 ah-28" strokeWidth={1.3} />
                <div className="absolute inset-x-0 text-center ay-40 fs-10 lh-13">
                  <span className="block">{first}</span><span className="block">{second}</span>
                </div>
              </div>
            );
          })}

          {/* pack size */}
          {product.packs.length > 0 && <div className="absolute whitespace-nowrap ax-555 ay-368.5 fs-11.5 lh-15 font-bold text-[#111]">Select Pack Size</div>}
          {product.packs.map((p, i) => (
            <button key={p} type="button" aria-pressed={i === pack} onClick={() => setPack(i)}
              style={{ "--x": 554 + i * 152 }}
              className={`absolute cursor-pointer ax-(--x) ay-389 aw-139 ah-42 br-8 fs-11.5 ${i === pack ? "border-brand bg-[#fff5f5] font-bold text-brand bw-1.5" : "border border-[#e2e2e2] bg-[#f3f3f3] font-medium text-[#333]"}`}>
              {p}
              {i === pack && <RedCheck className="ax-120 ay-[-4] aw-16 ah-16" tick="aw-[9.92] ah-[9.92]" />}
            </button>
          ))}

          {/* buttons */}
           <div className="absolute z-[10] -top-[5px]">
          <Link href={enquiry} className="absolute flex items-center justify-center bg-brand font-bold text-white ax-554 ay-447 aw-292 ah-34 gp-8 br-6 fs-12">
            Enquire Now <ArrowRight className="shrink-0 aw-14 ah-14" strokeWidth={2.2} />
          </Link>
          <a href={company.phoneHref} className="absolute flex items-center justify-center border-brand font-bold text-brand ax-860 ay-447 aw-138 ah-34 gp-6 bw-1.5 br-6 fs-12">
            <Headset className="shrink-0 aw-15 ah-15" strokeWidth={2} /> Call Us
          </a>
</div>
          {/* trust row */}
          <div className="absolute ax-551 ay-489 aw-456 ah-48 br-8" />
          {TRUST.map(({ Icon, label, box, icon, text }) => (
            <div key={label[0]}>
              <div className={`absolute border-2 border-black/40 ay-493 ah-40 br-6 ${box}`} />
              <Icon className={`text-brand ${icon}`} strokeWidth={1.4} />
              <div className={`text-[#333] ${text}`}>
                <span className="block">{label[0]}</span><span className="block text-[#555]">{label[1]}</span>
              </div>
            </div>
          ))}

          {/* ───── tabs ───── */}
          <div className="absolute bg-[#dcdcdc] ax-32 ay-587 aw-960 ah-1" />
          {tabs.map(({ id, label, box }) => {
            const active = id === activeTab;
            return (
              <button key={id} type="button" aria-pressed={active} disabled={id === "how-to-use"} onClick={() => openTab(id)}
                className={`absolute flex cursor-pointer items-center justify-center whitespace-nowrap fs-11.5 lh-15 disabled:cursor-default ${box} ${active ? "bg-brand font-semibold text-white ay-557 ah-31 br-6" : "font-medium ay-555 ah-30"}`}>
                {label}
              </button>
            );
          })}

          {/* ───── product details ───── */}
          <div id="pd-details" className="absolute whitespace-nowrap ax-39 ay-[605.9] fs-15.5 lh-[20.2] font-bold text-[#111]">Product Details</div>
          <div className="absolute ax-39 ay-[628.3] aw-420 fs-11 lh-[15.4]">
            {product.details.map((line) => <span key={line} className="block">{line}</span>)}
          </div>
          {product.points.map((point, i) => {
            const y = [707, 726, 744, 762, 781][i];
            return (
              <div key={point} style={{ "--icon": y - 6.5, "--text": y - 7.15 }}>
                <Check className="absolute text-brand ax-39.5 ay-(--icon) aw-13 ah-13" strokeWidth={2.6} />
                <div className="absolute whitespace-nowrap ax-64 ay-(--text) fs-11 lh-[14.3]">{point}</div>
              </div>
            );
          })}

          {/* specifications card */}
          <div className="absolute bg-[linear-gradient(135deg,#fdeef0_0%,#fceaec_100%)] ax-486 ay-605 aw-506 ah-191 br-12" />
          <ClipboardList className="text-brand absolute ax-499 ay-614 aw-16 ah-16" strokeWidth={1.8} />
          <div id="pd-specifications" className="absolute whitespace-nowrap ax-522 ay-[612.55] fs-14.5 lh-[18.9] font-bold text-brand">Product Specifications</div>
          {specs.map(([key, value], i) => (
            // rows are 20 apart; 14 is the row's line height
            <div key={key} style={{ "--y": 646 + i * 20, "--line": 663 + i * 20 }}>
              <div className="absolute whitespace-nowrap font-bold text-[#111] ax-511 ay-(--y) fs-[10.8] lh-14">{key}</div>
              <div className="absolute whitespace-nowrap ax-642 ay-(--y) fs-[10.8] lh-14">{value}</div>
              {i < specs.length - 1 && <div className="absolute bg-[#e9d6d9] ax-499 ay-(--line) aw-301 ah-1" />}
            </div>
          ))}
          <div className="absolute overflow-hidden bg-[#f1f1f1] ax-814 ay-618 aw-168 ah-162 br-12">
            <Img src={product.image} />
          </div>

          <div className="absolute bg-[#e6e6e6] ax-32 ay-812 aw-960 ah-1" />

          {/* ───── ideal for every space ───── */}
          <div className="absolute whitespace-nowrap ax-35 ay-819.25 fs-16.5 lh-21.5 font-bold text-[#111]">Ideal For Every Space</div>
          {product.spaces.map((s, i) => {
            const Icon = SPACE_ICONS[s.icon];
            return (
              <div key={s.label}>
                <div className={`absolute overflow-hidden ay-849 ah-135 br-8 ${SPACE_BOXES[i]}`} style={{ background: s.tint }}>
                  <Img src={s.image} />
                </div>
                <div style={{ "--x": s.pill[0], "--w": s.pill[1] }} className="absolute flex items-center justify-center bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)] ax-(--x) ay-956 aw-(--w) ah-22 br-11 gp-5">
                  {s.plain ? (
                    <Icon className="shrink-0 text-brand aw-13 ah-13" strokeWidth={2} />
                  ) : (
                    <span className={`grid place-items-center bg-brand text-white aw-14 ah-14 ${s.label === "Office" ? "br-3" : "rounded-full"}`}>
                      <Icon className="shrink-0 aw-9 ah-9" strokeWidth={2.4} />
                    </span>
                  )}
                  <span className="font-bold fs-11">{s.label}</span>
                </div>
              </div>
            );
          })}

          {/* why choose */}
          <div className="absolute overflow-hidden bg-brand-soft ax-758 ay-831 aw-243 ah-154 br-12">
            <svg viewBox="0 0 70 70" aria-hidden="true" className="absolute ax-171 ay-4 aw-70 ah-70">
              <path d="M62 6 C 40 6, 24 22, 22 46 C 44 46, 60 30, 62 6 Z" fill="#f7bcbf" opacity=".75" />
              <path d="M66 28 C 52 30, 42 40, 42 56 C 56 54, 66 44, 66 28 Z" fill="#f7bcbf" opacity=".6" />
              <path d="M22 46 C 30 38, 42 26, 58 12" stroke="#fff" strokeWidth="1" fill="none" opacity=".7" />
            </svg>
          </div>
          <div className="absolute whitespace-nowrap ax-776 ay-[842.9] fs-14 lh-[18.2] font-bold text-[#111]">Why Choose</div>
          <div className="absolute whitespace-nowrap ax-776 ay-[857.4] fs-24 lh-[31.2] font-bold text-brand">Papyrus?</div>
          {product.why.map((reason, i) => (
            <div key={reason} style={{ "--icon": 899.5 + i * 27, "--text": 900.05 + i * 27 }}>
              <RedCheck className="ax-777.5 ay-(--icon) aw-17 ah-17" tick="aw-[10.54] ah-[10.54]" />
              <div className="absolute whitespace-nowrap font-medium ax-805 ay-(--text) fs-[12.2] lh-[15.9]">{reason}</div>
            </div>
          ))}

          <Divider className="ay-1006" />

          {/* ───── comparison ───── */}
          <div id="pd-features" className="absolute whitespace-nowrap ax-39 ay-[1008.6] fs-16 lh-[20.8] font-bold text-[#111]">
            Papyrus <span className="italic tracking-[-0.06em] text-brand">vs</span> Ordinary {product.name}
          </div>
          <div className="absolute overflow-hidden border border-[#dcdcdc] bg-white ax-36 ay-1037 aw-386 ah-119 br-4">
            <div className="absolute inset-x-0 top-0 bg-[#f0f0f0] ah-23" />
            <div className="absolute top-0 bg-brand ax-142 aw-128 ah-23" />
            <div className="absolute top-0 flex items-center font-bold ax-8 ah-23 fs-9.5">Features</div>
            <div className="absolute top-0 flex items-center justify-center font-bold text-white ax-142 aw-128 ah-23 fs-9.5">Papyrus {product.name}</div>
            <div className="absolute top-0 flex items-center justify-center font-bold ax-270 aw-116 ah-23 fs-9.5">Ordinary</div>
            {product.compare.map((c, i) => (
              <div key={c} style={{ "--row": 23 + i * 19.2, "--big": 27.1 + i * 19.2, "--small": 28.1 + i * 19.2 }}>
                <div className={`absolute inset-x-0 ay-(--row) ah-[19.2] ${i % 2 ? "bg-[#f4f4f4]" : "bg-white"}`} />
                <div className="absolute flex items-center ax-14 ay-(--row) ah-[19.2] fs-[9.6]">{c}</div>
                <Check className="absolute text-brand ax-202.5 ay-(--big) aw-11 ah-11" strokeWidth={2.8} />
                {i === 4
                  ? <Check className="absolute text-brand ax-324.5 ay-(--big) aw-11 ah-11" strokeWidth={2.8} />
                  : <X className="absolute text-[#777] ax-325.5 ay-(--small) aw-9 ah-9" strokeWidth={2.4} />}
              </div>
            ))}
          </div>
          <div className="absolute overflow-hidden bg-[linear-gradient(135deg,#f3c4c6,#fbe2e2)] ax-439 ay-1031 aw-200 ah-125 br-8">
            <Img src={product.image} />
          </div>

          {/* certifications */}
          <div className="absolute whitespace-nowrap ax-669 ay-[1023.85] fs-[15.6] lh-[20.3] font-bold text-[#111]">Certifications & Trust</div>
          {CERTS.map(({ Icon, box, width }, i) => (
            <div key={box} style={{ "--x": width / 2 - 15 }} className={`absolute bg-brand-soft ay-1054 ah-90 br-6 ${box}`}>
              <Icon className="absolute text-brand ax-(--x) ay-13 aw-30 ah-30" strokeWidth={1.3} />
              <div className="absolute inset-x-0 text-center font-medium ay-48 fs-[10.3] lh-14">
                <span className="block">{product.certs[i][0]}</span><span className="block">{product.certs[i][1]}</span>
              </div>
            </div>
          ))}

          <Divider className="ay-1168" />

          {/* ───── reviews (only when the product has real ones) ───── */}
          {reviewCount > 0 && (
            <>
              <div id="pd-reviews" className="absolute whitespace-nowrap ax-32 ay-[1173.6] fs-16 lh-[20.8] font-bold text-[#111]">Customer Reviews ({reviewCount})</div>
              <div className="absolute bg-brand-soft ax-36 ay-1206 aw-164 ah-73 br-8" />
              <div className="absolute whitespace-nowrap ax-63 ay-[1210.1] fs-26 lh-[33.8] font-bold text-[#111]">{rating}</div>
              <div className="absolute whitespace-nowrap ax-108 ay-[1221.55] fs-13 lh-[16.9] text-[#333]">/5</div>
              <div className="absolute whitespace-nowrap ax-63 ay-[1254.85] fs-11 lh-[14.3] font-medium">Based on {reviewCount} reviews</div>
              {product.reviews.slice(0, 3).map((r, i) => (
                <div key={r.name} className={`absolute overflow-hidden border border-[#e8e8e8] bg-white ay-1207 aw-236 ah-70 br-8 pad-8 fs-8.5 ${REVIEW_X[i]}`}>
                  <strong className="block">{r.name} · {r.rating}/5</strong>
                  <span className="text-[#555]">{r.text}</span>
                </div>
              ))}
              <Divider className="ay-1293" />
            </>
          )}

          {/* everything below moves up 125 when there are no reviews */}
          <div className={`absolute inset-x-0 h-0 ${reviewCount ? "top-0" : "top-0 shift-[-125]"}`}>
          {/* ───── you may also like ───── */}
          <div className="absolute whitespace-nowrap ax-33 ay-[1298.9] fs-15.5 lh-[20.2] font-bold text-[#111]">You May Also Like</div>
          {related.map((r, i) => (
            <Link key={r.id} href={`/products/${r.id}`}
              className={`absolute flex items-center border border-[#e8e8e8] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)] ay-1326 aw-304 ah-95 gp-12 pad-10 br-10 ${RELATED_X[i]}`}>
              <img src={r.image} alt="" className="object-cover aw-112 ah-74 br-6" />
              <span>
                <span className="block font-bold text-[#111] fs-[10.3]">Papyrus {r.name}</span>
                <span className="inline-flex items-center bg-brand font-bold text-white amt-8 br-4 gp-4 apx-8 apy-3 fs-8.5">
                  View Product <ArrowRight className="shrink-0 aw-8 ah-8" strokeWidth={2.6} />
                </span>
              </span>
            </Link>
          ))}

          {/* ───── bottom banner ───── */}
          <div className="absolute overflow-hidden bg-[#adc7a2] ax-0 ay-1447 aw-1024 ah-89">
            <svg viewBox="0 0 1024 89" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
              <path d="M690 0 C 790 4, 860 30, 1024 14 L1024 0 Z" fill="#fff" opacity=".95" />
              <path d="M720 6 C 820 14, 900 34, 1024 28 L1024 14 C 870 30, 800 6, 720 6Z" fill="#fff" opacity=".12" />
              {/* leaves */}
              <g fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2">
                <path d="M4 40 C 20 44, 34 60, 30 86 C 12 80, 2 62, 4 40Z" />
                <path d="M30 60 C 46 62, 56 74, 54 89 C 38 86, 30 76, 30 60Z" />
                <path d="M1022 46 C 1004 52, 992 68, 996 89 C 1012 82, 1022 66, 1022 46Z" />
                <path d="M996 66 C 982 68, 972 78, 974 89 C 988 86, 996 78, 996 66Z" />
              </g>
            </svg>
          </div>
          <div className="absolute whitespace-nowrap ax-99 ay-1466 fs-22.5 lh-28 font-bold text-white">
            <span className="block">Bring Home Everyday</span>
            <span className="block">Softness & Hygiene</span>
          </div>
          <Link href={enquiry} className="absolute flex items-center justify-center bg-white font-bold text-brand ax-732 ay-1478 aw-157 ah-36 br-18 gp-8 fs-14.5">
            Order Now <ArrowRight className="shrink-0 aw-15 ah-15" strokeWidth={2.4} />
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
     
      <img src={product.gallery[0]} alt={`Papyrus ${product.name}`} className="w-full rounded-xl object-cover" />
      <div>
        <h1 className="text-3xl font-bold">Papyrus {product.name}</h1>
        <p className="mt-2 text-xl font-bold text-brand">
          {product.price ? `₹ ${product.price.toFixed(2)}` : "Price on request"}
        </p>
        <p className="mt-3 leading-relaxed">{product.intro}</p>
      </div>
      {product.packs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.packs.map((p, i) => (
            <button key={p} type="button" aria-pressed={i === pack} onClick={() => setPack(i)}
              className={`rounded-lg border px-4 py-2 text-sm ${i === pack ? "border-brand text-brand" : ""}`}>
              {p}
            </button>
          ))}
        </div>
      )}
      <div className="flex gap-3">
        <Link href={enquiry} className="flex-1 rounded-md py-3 text-center bg-brand font-bold text-white">Enquire Now</Link>
        <a href={company.phoneHref} className="rounded-md border border-brand px-5 py-3 font-bold text-brand">Call Us</a>
      </div>
      <ul className="list-disc space-y-1 pl-5">{product.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <dl className="rounded-xl p-4 text-sm bg-brand-soft">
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