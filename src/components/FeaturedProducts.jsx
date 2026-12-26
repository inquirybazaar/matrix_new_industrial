"use client";

import Link from "next/link";
import { useState } from "react";
import { Figtree } from "next/font/google";
import Icon from "@/components/Icon";
import { products } from "@/data/home";

const figtree = Figtree({ subsets: ["latin"] });

const PER_SET = 4;

const BRANCH = "";

const ARROW =
  "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#e9e0d2] transition hover:bg-[#1c1a1a] hover:text-white";

const rupees = (value) => `₹${value.toLocaleString("en-IN")}`;

function ProductCard({ product }) {
  const { id, brand, name = [], image, price, mrp } = product;
  // Uses `title` and `details` if your data has them, otherwise brand + name lines.
  const title = product.title ?? [brand, name[0]].filter(Boolean).join(" ");
  const details = product.details ?? name.slice(1).join(", ");

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#e9e0d2] bg-white">
      <Link href={`/products/${id}`} className="group block">
        <div className="relative aspect-square overflow-hidden bg-[#fdf6e5]">
          {BRANCH && (
            <img
              src={BRANCH}
              alt=""
              className="pointer-events-none absolute left-0 top-0 w-[40%]"
            />
          )}
          <img
            src={image}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover drop-shadow-[0_0.6rem_0.6rem_rgb(90_60_30/0.22)] transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="px-3 pt-[17px] sm:px-[19px]">
          <h3 className="text-[15px] font-bold leading-[24px] text-[#1c1a1a] sm:text-[19px]">
            {title}
          </h3>
          {details && (
            <p className="mt-[7px] text-[13px] leading-[22px] text-[#66615c] sm:text-[17px]">
              {details}
            </p>
          )}
          {price != null && (
            <p className="mt-[11px] flex items-baseline gap-[8px]">
              <span className="text-[20px] font-bold text-[#1c1a1a]">{rupees(price)}</span>
              {mrp != null && (
                <del className="text-[16px] text-[#77716b]">{rupees(mrp)}</del>
              )}
            </p>
          )}
        </div>
      </Link>

      {/* mt-auto keeps every button on the same line */}
      <div className="mt-auto px-3 pb-[19px] pt-[24px] sm:px-[19px]">
        <Link
          href={`/enquiry?product=${id}`}
          className="flex min-h-[54px] items-center justify-center rounded-full bg-[#1c1a1a] px-3 text-center text-[14px] font-bold text-white transition hover:bg-black sm:text-[18px]"
        >
          View more
        </Link>
      </div>
    </article>
  );
}

export default function FeaturedProducts() {
  const [offset, setOffset] = useState(0);
  const total = products.length;
  const many = total > PER_SET;

  const visible = Array.from(
    { length: Math.min(PER_SET, total) },
    (_, i) => products[(offset + i) % total],
  );

  // direction: -1 = previous set, 1 = next set (wraps around)
  const step = (direction) =>
    setOffset((o) => (((o + direction * PER_SET) % total) + total) % total);

  return (
    <section id="featured" className={`${figtree.className} mt-4 px-4 py-10 lg:py-14`}>
      <div className="mx-auto w-full max-w-[1368px]">
        {/* HEADING */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-[0.65rem] text-[0.7rem] font-bold uppercase tracking-[0.18em]">
              <span aria-hidden="true" className="h-px w-[1.4rem] bg-coral" />
              Our Bestsellers
            </p>
            <h2 className="mt-2 text-[2rem] font-bold leading-[1.2] tracking-tight lg:text-[2.6rem]">
              Featured Products
            </h2>
            <p className="mt-2 text-[0.9rem] font-medium text-muted">
              Our most loved and high-performing tissue products.
            </p>
          </div>

          {many && (
            <div className="flex gap-2">
              <button type="button" aria-label="Previous products" onClick={() => step(-1)} className={ARROW}>
                <Icon name="arrowLeft" className="h-[1.1rem] w-[1.1rem]" strokeWidth={2.2} />
              </button>
              <button type="button" aria-label="Next products" onClick={() => step(1)} className={ARROW}>
                <Icon name="arrowRight" className="h-[1.1rem] w-[1.1rem]" strokeWidth={2.2} />
              </button>
            </div>
          )}
        </div>

        {/* CARDS */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}