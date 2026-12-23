"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import { products } from "@/data/home";

const PER_SET = 3;

const BUTTON =
  "row-start-1 grid h-8 w-8 shrink-0 self-center place-items-center rounded-full transition-all duration-300 hover:scale-110 sm:h-[2.8rem] sm:w-[2.8rem]";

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
    <section id="featured" className="relative isolate mt-4 overflow-hidden">
      {/* FULL SECTION BACKGROUND */}
      {/* <img
        src="/fp_bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center"
      /> */}

      <div className="mx-auto grid w-full gap-8 px-5 py-10 lg:min-h-[26rem] lg:content-center lg:py-14 lg:grid-cols-[12rem_minmax(0,1fr)] lg:items-center lg:px-12">
        {/* LEFT CONTENT */}
        <div>
          <p className="flex items-center gap-[0.65rem] text-[0.6rem] font-bold uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-[1.4rem] bg-coral" />
            Our Bestsellers
          </p>

          <h2 className="mt-[0.8rem] text-[2.6rem] font-bold leading-[1.2] tracking-tight">
            Featured
            <br />
            Products
          </h2>

          <p className="mt-[0.8rem] max-w-[9.5rem] text-[0.75rem] font-medium leading-[1.1rem] text-muted">
            Our most loved and high-performing tissue products.
          </p>

          {!many && <span className="sr-only">All products are shown.</span>}
        </div>

        {/* SLIDER: row 1 = arrows + images, row 2 = labels */}
        <div className="grid grid-cols-[auto_repeat(3,minmax(0,1fr))_auto] grid-rows-[auto_auto] gap-x-2 gap-y-4 sm:gap-x-6 lg:gap-y-6">
          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => step(-1)}
            className={`${BUTTON} col-start-1 ${many ? "" : "invisible"} bg-white text-black shadow-[0_0.2rem_0.8rem_rgb(0_0_0/0.16)] hover:bg-coral hover:text-white`}
          >
            <Icon
              name="arrowLeft"
              className="h-[1.1rem] w-[1.1rem]"
              strokeWidth={2.2}
            />
          </button>

          {/* PRODUCT CARDS */}
          {visible.map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.id}`}
              className="row-span-2 row-start-1 grid min-w-0 grid-rows-subgrid"
            >
              {/* Same shape box for every image, all sitting on one baseline */}
              <div className="aspect-[4/3] w-full">
                <img
                  src={p.image}
                  alt=""
                  className="h-full w-full origin-bottom object-contain object-bottom lg:scale-[1.15] drop-shadow-[0_0.9rem_0.8rem_rgb(90_50_40/0.25)]"
                />
              </div>

              {/* Labels share one grid row, so their heights match */}
              <div className="flex min-h-[3.8rem] flex-col items-center justify-center rounded-[0.8rem] bg-white px-[0.4rem] py-[0.5rem] text-center shadow-[0_0.4rem_1rem_rgb(80_60_50/0.18)]">
                <span className="text-[0.74rem] font-extrabold leading-[1rem]">
                  {p.brand}
                </span>

                {p.name.map((line) => (
                  <span
                    key={line}
                    className="text-[0.66rem] font-medium leading-[0.9rem]"
                  >
                    {line}
                  </span>
                ))}
              </div>
            </Link>
          ))}

          {/* NEXT BUTTON */}
          <button
            type="button"
            aria-label="Next products"
            onClick={() => step(1)}
            className={`${BUTTON} col-start-5 ${many ? "" : "invisible"} bg-coral text-white shadow-[0_0.2rem_0.8rem_rgb(245_106_102/0.4)]`}
          >
            <Icon
              name="arrowRight"
              className="h-[1.1rem] w-[1.1rem]"
              strokeWidth={2.2}
            />
          </button>
        </div>
      </div>
    </section>
  );
}