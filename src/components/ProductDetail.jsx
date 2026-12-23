"use client";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowRight, BadgeCheck, Check, CirclePlus, ClipboardList, Droplet, Feather, Headset,
  House, Layers, Leaf, MessageCircle, Monitor, Package, ShieldCheck, Star, Truck, X,
} from "lucide-react";
import { company, enquiryHref, productRange } from "@/data/products";
import CTA from "./CTA";

// icon names used in data/products.js
const SPACE_ICONS = { house: House, monitor: Monitor, package: Package, medical: CirclePlus, shield: ShieldCheck };

const FEATURES = [
  { Icon: Feather, label: ["Ultra Soft", "Touch"] },
  { Icon: Droplet, label: ["Highly", "Absorbent"] },
  { Icon: Layers, label: ["Strong &", "Durable"] },
  { Icon: ShieldCheck, label: ["Hygienic", "& Safe"] },
  { Icon: Leaf, label: ["Multi", "Purpose"] },
];

const TRUST = [
  { Icon: Truck, label: ["Fast Delivery", "Across India"] },
  { Icon: ShieldCheck, label: ["Quality", "Assured"] },
  { Icon: Headset, label: ["Dedicated", "Support"] },
  { Icon: Package, label: ["Bulk Orders", "Available"] },
];

const CERT_ICONS = [CirclePlus, Leaf, BadgeCheck, ShieldCheck];

// Simple product FAQs (you can later move these into product data)
const PRODUCT_FAQS = [
  {
    q: "What pack sizes are available?",
    a: "Pack sizes vary by product. Select your preferred pack above or contact us for bulk options.",
  },
  {
    q: "Do you deliver across India?",
    a: "Yes, we deliver across India. Delivery time depends on your location and order quantity.",
  },
  {
    q: "Is this suitable for commercial / bulk use?",
    a: "Yes. We supply both retail and bulk orders for homes, offices, hotels, and institutions.",
  },
  {
    q: "How can I place an order or get a quote?",
    a: "Click “Enquire Now” or call/WhatsApp us. Share the product and quantity and we’ll respond quickly.",
  },
];

function Img({ src }) {
  return (
    <img
      src={src}
      alt=""
      onError={(e) => (e.currentTarget.style.display = "none")}
      className="absolute inset-0 size-full object-cover"
    />
  );
}

const RedCheck = ({ className = "" }) => (
  <span className={`grid size-4 shrink-0 place-items-center rounded-full bg-brand text-white ${className}`}>
    <Check className="size-2.5" strokeWidth={3} />
  </span>
);

// Uses company.whatsappHref if defined, otherwise builds a wa.me link from the phone number
const whatsappHref =
  company.whatsappHref ?? `https://wa.me/${company.phoneHref.replace(/\D/g, "")}`;

// Three equal-width buttons, shared by desktop and mobile
function ActionButtons({ enquiry, className = "" }) {
  const base =
    "flex h-12 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-lg border text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex-row sm:gap-2 sm:text-[0.8rem]";

  return (
    <div className={`grid grid-cols-3 gap-2.5 ${className}`}>
      <Link href={enquiry} className={`${base} border-brand bg-brand text-white hover:border-[#111] hover:bg-[#111]`}>
        Enquire Now <ArrowRight className="size-3.5" />
      </Link>
      <a href={company.phoneHref} className={`${base} border-brand bg-white text-brand hover:bg-brand hover:text-white`}>
        <Headset className="size-4" /> Call Us
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border-[#128C4A] bg-[#128C4A] text-white hover:bg-white hover:text-[#128C4A]`}
      >
        <FaWhatsapp className="size-4.5" /> WhatsApp
      </a>
    </div>
  );
}

export default function ProductDetail({ product }) {
  const [pack, setPack] = useState(0);
  const [thumb, setThumb] = useState(0);
  const [activeTab, setActiveTab] = useState("details");
  const [openFaq, setOpenFaq] = useState(0);

  const gallery = product.gallery.slice(0, 5);
  const enquiry = enquiryHref(product, product.packs[pack]);
  const reviewCount = product.reviews.length;
  const rating = reviewCount
    ? (product.reviews.reduce((t, r) => t + r.rating, 0) / reviewCount).toFixed(1)
    : null;
  const save = product.price && product.mrp
    ? Math.round((1 - product.price / product.mrp) * 100)
    : 0;
  const specs = [["Brand", "Papyrus"], ...product.specs];
  const related = productRange
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (b.group === product.group ? 1 : 0) - (a.group === product.group ? 1 : 0))
    .slice(0, 3);

  const tabs = [
    { id: "details", label: "Product Details" },
    { id: "specifications", label: "Specifications" },
    // { id: "features", label: "Features" },
    { id: "why", label: "Why Choose Us" },
    ...(reviewCount ? [{ id: "reviews", label: `Reviews (${reviewCount})` }] : []),
    { id: "faqs", label: "FAQs" },
  ];
useEffect(() => {
  const sectionIds = tabs.map((tab) => `pd-${tab.id}`);

  const handleScroll = () => {
    const offset = 160;
    let currentSection = tabs[0].id;

    sectionIds.forEach((id, index) => {
      const section = document.getElementById(id);

      if (section && section.getBoundingClientRect().top <= offset) {
        currentSection = tabs[index].id;
      }
    });

    setActiveTab(currentSection);
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, [product.id]);

const openTab = (id) => {
  setActiveTab(id);

  const el = document.getElementById(`pd-${id}`);

  if (!el) return;

  const top =
    el.getBoundingClientRect().top +
    window.scrollY -
    150;

  window.scrollTo({
    top,
    behavior: "smooth",
  });
};

  return (
    <>
      <section id="product-detail" className="relative bg-white text-[#222]">
        <MobileDetail
          product={product}
          enquiry={enquiry}
          specs={specs}
          related={related}
          pack={pack}
          setPack={setPack}
        />

        <div className="mx-auto hidden max-w-full px-12 pt-11 leading-snug lg:block">
          {/* gallery + info */}
          <div className="grid grid-cols-[31rem_1fr] gap-6">
            <div className="sticky top-24 flex h-104 gap-3 self-start">
              {gallery.length > 1 && (
                <div className="flex w-18 flex-col gap-2">
                  {gallery.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      aria-label={`Show image ${i + 1}`}
                      aria-pressed={i === thumb}
                      onClick={() => setThumb(i)}
                      className={`relative h-16 cursor-pointer overflow-hidden rounded-md bg-[#f1f1f1] ${
                        i === thumb ? "border-2 border-brand" : "border border-[#e4e4e4]"
                      }`}
                    >
                      <Img src={src} />
                    </button>
                  ))}
                </div>
              )}
              <div className="relative flex-1 overflow-hidden rounded-lg border border-[#eee]">
                <Img src={gallery[thumb]} />
              </div>
            </div>

            <div>
              <div className="text-2xl font-bold tracking-tight text-[#111]">
                Papyrus {product.name}
              </div>
              <div className="flex divide-x divide-[#555] text-xs py-2">
                {product.highlights.map((h) => (
                  <span key={h} className="px-2 first:pl-0">
                    {h}
                  </span>
                ))}
              </div>

              {rating && (
                <div className="mt-2 flex items-center gap-0.5 text-2xs">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-3.5 fill-[#f5b400]" strokeWidth={0} />
                  ))}
                  <span className="ml-2">
                    {rating} ({reviewCount} Reviews)
                  </span>
                </div>
              )}

              <div className="mt-4">
                {product.price ? (
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl font-bold text-brand">
                      ₹ {product.price.toFixed(2)}
                    </span>
                    {product.mrp && (
                      <>
                        <span className="text-xs text-[#777] line-through">
                          ₹{product.mrp.toFixed(2)}
                        </span>
                        <span className="rounded bg-brand px-2.5 py-0.5 text-3xs font-bold text-white">
                          Save {save}%
                        </span>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-brand/20 bg-gradient-to-r from-[#fff1f2] via-white to-[#fff7f7] p-3.5 shadow-sm transition-all duration-300 hover:border-brand/40 hover:shadow-md">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-md shadow-brand/20">
                        <MessageCircle className="size-5" strokeWidth={2} />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[0.7rem] font-bold uppercase tracking-wider text-brand">
                          Get the best deal
                        </span>
                        <span className="mt-0.5 block text-lg font-extrabold text-[#111]">
                          Price on Request
                        </span>
                        <span className="mt-0.5 block text-[0.75rem] text-[#444]">
                          Contact us for pricing &amp; bulk enquiries
                        </span>
                      </div>
                    </div>
                    <Link
                      href={enquiry}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-[0.75rem] font-bold text-white transition-colors hover:bg-brand/90"
                    >
                      Get Quote <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              <p  className="mt-4 text-[0.85rem] leading-7 text-[#444]">{product.intro}</p>
<ul className="my-5 grid grid-cols-5 gap-1.5">
  {FEATURES.map(({ Icon, label }, i) => {
    const lines = product.features?.[i] ?? label;

    return (
      <li
        key={label[0]}
        className="flex flex-col items-center gap-2 rounded-t-full rounded-b-2xl bg-gradient-to-b from-[#E5F2E7] to-[#F8FCF8] px-1 pt-2 pb-3.5 text-center"
      >
        <span className="grid size-11 place-items-center rounded-full bg-[#A8CDAE] text-white shadow-lg shadow-[#A8CDAE]/25 ring-4 ring-white">
          <Icon className="size-5" strokeWidth={1.8} />
        </span>

        <span className="text-[0.7rem] leading-snug font-bold text-[#111]">
          {lines[0]}
          <br />
          {lines[1]}
        </span>
      </li>
    );
  })}
</ul>

              {product.packs.length > 0 && (
                <>
                  <div className="mt-3 text-2xs font-bold text-[#111]">Select Pack Size</div>
                  <div className="mt-1.5 grid grid-cols-3 gap-3">
                    {product.packs.map((p, i) => (
                      <button
                        key={p}
                        type="button"
                        aria-pressed={i === pack}
                        onClick={() => setPack(i)}
                        className={`relative h-10.5 cursor-pointer rounded-lg border text-2xs ${
                          i === pack
                            ? "border-brand bg-[#fff5f5] font-bold text-brand"
                            : "border-[#e2e2e2] bg-[#f3f3f3] font-medium text-[#333]"
                        }`}
                      >
                        {p}
                        {i === pack && <RedCheck className="absolute -top-2 -right-1" />}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <ActionButtons enquiry={enquiry} className="mt-4" />

<div className="mt-4 grid grid-cols-2 gap-2.5">
  {TRUST.map(({ Icon, label }) => (
    <div
      key={label[0]}
      className="group flex items-center gap-3 rounded-xl border border-[#f0dfe1] bg-linear-to-br from-white to-[#fff5f6] px-2.5 py-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md"
    >
   <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand/10 transition-colors group-hover:bg-brand">
  <Icon
    className="size-5 text-brand transition-colors group-hover:text-white"
    strokeWidth={1.7}
  />
</div>

      <div className="min-w-0">
        <span className="block text-sm font-bold leading-snug text-[#111]">
          {label[0]}
        </span>
        <span className="mt-0.5 block text-[0.8rem] font-medium leading-snug text-[#333]">
          {label[1]}
        </span>
      </div>
    </div>
  ))}
</div>
            </div>
          </div>

          {/* tabs */}
<div className="sticky top-12 z-30 -mx-12 mt-6 flex gap-4 border-b border-[#dcdcdc] bg-white px-12 py-2 shadow-sm">
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === activeTab}
                disabled={id === "how-to-use"}
                onClick={() => openTab(id)}
                className={`h-8 min-w-28 cursor-pointer rounded-t-md px-4 text-2xs disabled:cursor-default ${
                  id === activeTab ? "bg-brand font-semibold text-white" : "font-medium"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* details + specifications */}
          <div className="grid grid-cols-[1fr_31.5rem] gap-4 border-b border-[#e6e6e6] py-4">
            <div
              id="pd-details"
              className="rounded-2xl border border-[#f0dfe1] bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold text-[#111]">Product Details</h2>
              <span aria-hidden="true" className="mt-1.5 block h-1 w-12 rounded-full bg-brand" />

              {product.details.map((line) =>
               (
                  <p key={line} className="mt-4 text-[0.85rem] leading-7 text-[#444]">
                    {line}
                  </p>
                )
              )}

              <ul className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#f0dfe1] pt-5 text-xs font-medium text-[#222]">
                {product.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl border border-transparent bg-[#fff7f7] px-3 py-2.5 transition-colors hover:border-brand/30 hover:bg-[#fff1f2]"
                  >
                    <RedCheck />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div id="pd-specifications">
              <div className="sticky top-28 flex h-78 flex-col rounded-2xl bg-linear-to-br from-[#fdeef0] to-[#fceaec] p-5">
                <h2 className="mb-3 flex shrink-0 items-center gap-2 text-sm font-bold text-brand">
                  <ClipboardList className="size-4" />
                  Product Specifications
                </h2>
                <dl className="min-h-0 flex-1 divide-y divide-[#e9d6d9] overflow-y-auto pr-1 text-xs">
                  {specs.map(([key, value]) => (
                    <div key={key} className="flex justify-between gap-4 py-2">
                      <dt className="font-bold text-[#111]">{key}</dt>
                      <dd className="text-right text-[#333]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* spaces + why choose */}
          <div className="grid grid-cols-[repeat(4,1fr)_1.45fr] gap-2 border-b border-[#e6e6e6] py-6">
            <h2 className="col-span-4 text-base font-bold text-[#111]">Ideal For Every Space</h2>

            <div
              id="pd-why"
              className="relative col-start-5 row-span-2 row-start-1 ml-3 overflow-hidden rounded-xl bg-brand-soft p-4"
            >
              <svg viewBox="0 0 70 70" aria-hidden="true" className="absolute top-1 right-0.5 size-18">
                <path
                  d="M62 6 C 40 6, 24 22, 22 46 C 44 46, 60 30, 62 6 Z"
                  fill="#f7bcbf"
                  opacity=".75"
                />
                <path
                  d="M66 28 C 52 30, 42 40, 42 56 C 56 54, 66 44, 66 28 Z"
                  fill="#f7bcbf"
                  opacity=".6"
                />
                <path
                  d="M22 46 C 30 38, 42 26, 58 12"
                  stroke="#fff"
                  fill="none"
                  opacity=".7"
                />
              </svg>
              <h2 className="text-sm font-bold text-[#111]">Why Choose</h2>
              <div className="mb-3 text-2xl font-bold text-brand">Papyrus?</div>
              <ul className="space-y-2.5 text-xs font-medium">
                {product.why.map((reason) => (
                  <li key={reason} className="flex items-center gap-2">
                    <RedCheck />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
{product.spaces.map((s) => {
  const Icon = SPACE_ICONS[s.icon] || House;

  return (
    <div
      key={s.label}
      className="relative h-34 overflow-hidden rounded-lg"
      style={{ background: s.tint }}
    >
      <Img src={s.image} />

      <div className="absolute bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white px-4 py-1 text-2xs font-bold shadow-sm">
        <Icon className="size-3.5 text-brand" />
        {s.label}
      </div>
    </div>
  );
})}
          </div>

          {/* comparison + certifications */}
          <div
            id="pd-features"
            className="grid grid-cols-[24rem_1fr_21rem] gap-4 border-b border-[#e6e6e6] py-6"
          >
            <div className="col-span-2 grid grid-cols-subgrid">
              <h2 className="col-span-2 mb-1 text-base font-bold text-[#111]">
                Papyrus <span className="text-brand italic">vs</span> Ordinary {product.name}
              </h2>
              <table className="w-full border border-[#dcdcdc] text-3xs">
                <thead className="bg-[#f0f0f0]">
                  <tr className="h-6">
                    <th className="px-2 text-left">Features</th>
                    <th className="w-32 bg-brand text-white">Papyrus {product.name}</th>
                    <th className="w-28">Ordinary</th>
                  </tr>
                </thead>
                <tbody>
                  {product.compare.map((c, i) => (
                    <tr key={c} className="h-5 even:bg-[#f4f4f4]">
                      <td className="px-3 py-2 lg:whitespace-nowrap">{c}</td>
                      <td>
                        <Check className="mx-auto size-3 text-brand" strokeWidth={2.8} />
                      </td>
                      <td>
                        {i === 4 ? (
                          <Check className="mx-auto size-3 text-brand" strokeWidth={2.8} />
                        ) : (
                          <X className="mx-auto size-2.5 text-[#777]" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="relative overflow-hidden rounded-lg">
                <Img src={product.image} />
              </div>
            </div>

            <div>
              <h2 className="mb-1 text-base font-bold text-[#111]">Certifications & Trust</h2>
              <div className="grid grid-cols-2 gap-1">
                {CERT_ICONS.map((Icon, i) => (
                  <div
                    key={i}
                    className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-lg bg-brand-soft px-2 py-3 text-center text-xs font-semibold leading-snug text-[#111]"
                  >
                    <Icon className="size-7.5 text-brand" strokeWidth={1.3} />
                    <div>
                      {product.certs[i].map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          {reviewCount > 0 && (
            <div id="pd-reviews" className="border-b border-[#e6e6e6] py-6">
              <h2 className="mb-2 text-base font-bold text-[#111]">
                Customer Reviews ({reviewCount})
              </h2>
              <div className="grid grid-cols-[10rem_repeat(3,1fr)] gap-4">
                <div className="rounded-lg bg-brand-soft px-7 py-2">
                  <span className="text-2xl font-bold">{rating}</span>
                  <span className="text-sm">/5</span>
                  <div className="text-2xs font-medium">Based on {reviewCount} reviews</div>
                </div>
                {product.reviews.slice(0, 3).map((r) => (
                  <div key={r.name} className="rounded-lg border border-[#e8e8e8] p-2 text-3xs">
                    <strong className="block">
                      {r.name} · {r.rating}/5
                    </strong>
                    <span className="text-[#555]">{r.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQs – now stays on the product page */}
          <div id="pd-faqs" className="border-b border-[#e6e6e6] py-6">
            <h2 className="mb-4 text-base font-bold text-[#111]">Frequently Asked Questions</h2>
            <div className="space-y-2">
              {PRODUCT_FAQS.map((item, i) => (
                <div key={item.q} className="rounded-lg border border-[#e8e8e8]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-medium font-semibold"
                  >
                    {item.q}
                    <span className="text-brand">{openFaq === i ? "−" : "+"}</span>
                  </button>
                  {openFaq === i && (
                    <div className="border-t border-[#eee] px-4 py-3 text-2xs text-[#444]">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

     <h2 className="mt-5 mb-3 text-base font-bold text-[#111]">You May Also Like</h2>
<div className="grid grid-cols-3 gap-4 pb-6">
  {related.map((r) => (
    <Link
      key={r.id}
      href={`/products/${r.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#e8e8e8] shadow-sm transition-shadow hover:shadow-md"
    >
      <img src={r.image} alt="" className="h-44 w-full object-cover" />

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-sm font-bold text-[#111]">Papyrus {r.name}</h3>

        {r.intro && (
          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#555]">
            {r.intro}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-sm font-bold text-brand">
            {r.price ? `₹ ${r.price.toFixed(2)}` : "Price on request"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-brand px-3 py-1.5 text-2xs font-bold text-white">
            View Product <ArrowRight className="size-3" />
          </span>
        </div>
      </div>
    </Link>
  ))}
</div>
        </div>

        {/* bottom banner */}
        <div className="relative hidden h-22 bg-[#adc7a2] lg:block">
          <svg
            viewBox="0 0 1024 89"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 size-full"
          >
            <path
              d="M690 0 C 790 4, 860 30, 1024 14 L1024 0 Z"
              fill="#fff"
              opacity=".95"
            />
            <path
              d="M720 6 C 820 14, 900 34, 1024 28 L1024 14 C 870 30, 800 6, 720 6Z"
              fill="#fff"
              opacity=".12"
            />
            <g fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2">
              <path d="M4 40 C 20 44, 34 60, 30 86 C 12 80, 2 62, 4 40Z M30 60 C 46 62, 56 74, 54 89 C 38 86, 30 76, 30 60Z" />
              <path d="M1022 46 C 1004 52, 992 68, 996 89 C 1012 82, 1022 66, 1022 46Z M996 66 C 982 68, 972 78, 974 89 C 988 86, 996 78, 996 66Z" />
            </g>
          </svg>
          <div className="relative mx-auto flex h-full max-w-[64rem] items-center justify-between pr-34 pl-25">
            <div className="text-[1.375rem] leading-tight font-bold text-white">
              Bring Home Everyday
              <br />
              Softness & Hygiene
            </div>
            <Link
              href={enquiry}
              className="flex h-9 items-center gap-2 rounded-full bg-white px-8 text-sm font-bold text-brand"
            >
              Order Now <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

/* Mobile layout */
function MobileDetail({
  product,
  enquiry,
  specs,
  related,
  pack,
  setPack,
}) {
  return (
    <div className="space-y-6 px-5 py-6 text-base lg:hidden">
      <img
        src={product.gallery[0]}
        alt={`Papyrus ${product.name}`}
        className="w-full rounded-xl object-cover"
      />
      <div>
        <h1 className="text-3xl font-bold">Papyrus {product.name}</h1>
        {product.price ? (
          <p className="mt-2 text-xl font-bold text-brand">
            ₹ {product.price.toFixed(2)}
          </p>
        ) : (
          <Link
            href={enquiry}
            className="mt-4 flex items-center gap-3 rounded-xl border border-brand/20 bg-gradient-to-r from-[#fff1f2] to-[#fff8f8] p-3.5 shadow-sm transition-all hover:border-brand/40 hover:shadow-md"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
              <MessageCircle className="size-5" strokeWidth={2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.65rem] font-bold uppercase tracking-wider text-brand">
                Get the best deal
              </span>
              <span className="block text-base font-extrabold text-[#222]">
                Price on Request
              </span>
              <span className="block text-[0.7rem] text-[#444]">
                Ask us for the latest price
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-brand" />
          </Link>
        )}
        <p className="mt-3 text-sm leading-relaxed">{product.intro}</p>
      </div>

      {product.packs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.packs.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-pressed={i === pack}
              onClick={() => setPack(i)}
              className={`rounded-lg border px-4 py-2 text-sm ${
                i === pack ? "border-brand text-brand" : ""
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      <ActionButtons enquiry={enquiry} />

      <ul className="list-disc space-y-1 pl-5">
        {product.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <dl className="rounded-xl bg-brand-soft p-4 text-sm">
        {specs.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-1.5">
            <dt className="font-bold">{k}</dt>
            <dd className="text-right">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Mobile Why Choose */}
      <div id="pd-why-mobile">
        <h2 className="text-xl font-bold">Why Choose Papyrus?</h2>
        <ul className="mt-3 space-y-2">
          {product.why.map((reason) => (
            <li key={reason} className="flex items-center gap-2">
              <RedCheck />
              {reason}
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile FAQs */}
      <div>
        <h2 className="text-xl font-bold">FAQs</h2>
        <div className="mt-3 space-y-2">
          {PRODUCT_FAQS.map((item) => (
            <div key={item.q} className="rounded-lg border border-[#e8e8e8] p-3">
              <div className="font-medium">{item.q}</div>
              <p className="mt-1 text-sm text-[#555]">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

<div>
  <h2 className="text-xl font-bold">You May Also Like</h2>
  <ul className="mt-3 space-y-3">
    {related.map((r) => (
      <li key={r.id}>
        <Link
          href={`/products/${r.id}`}
          className="flex gap-3 rounded-xl border border-[#e8e8e8] p-3 shadow-sm"
        >
          <img src={r.image} alt="" className="size-24 shrink-0 rounded-lg object-cover" />
          <div className="min-w-0">
            <h3 className="text-sm font-bold">Papyrus {r.name}</h3>
            {r.intro && (
              <p className="mt-1 line-clamp-2 text-xs text-[#555]">{r.intro}</p>
            )}
            <p className="mt-2 text-sm font-bold text-brand">
              {r.price ? `₹ ${r.price.toFixed(2)}` : "Price on request"}
            </p>
          </div>
        </Link>
      </li>
    ))}
  </ul>
</div>
    </div>
  );
}