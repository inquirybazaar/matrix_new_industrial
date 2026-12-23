"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import { products } from "@/data/home";

const slots = [
  {
    img: "left-[5%] w-[23%] bottom-[12%]",
    label: "left-[10%] w-[13%]",
  },
  {
    img: "left-[29%] w-[22%] bottom-[14%]",
    label: "left-[33%] w-[15%]",
  },
  {
    img: "left-[52%] w-[19%] bottom-[17%]",
    label: "left-[54%] w-[16%]",
  },
  {
    img: "left-[73%] w-[22%] bottom-[12%]",
    label: "left-[78%] w-[16%]",
  },
];

export default function FeaturedProducts() {
  const [offset, setOffset] = useState(0);

  const visible = Array.from(
    { length: Math.min(4, products.length) },
    (_, i) => products[(offset + i) % products.length]
  );

  const many = products.length > 4;

  const step = (d) =>
    setOffset((o) => (o + d + products.length) % products.length);

  return (
    <section
      id="featured"
      className="relative isolate overflow-hidden mt-4"
    >
      {/* FULL SECTION BACKGROUND */}
      {/* <img
        src="/fp_bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center"
      /> */}

      <div className="relative mx-auto grid w-full max-w-full gap-6 px-5 py-10 lg:block lg:h-[26rem] lg:p-0">

        {/* LEFT CONTENT */}
        <div className="relative z-10 lg:absolute lg:left-[3rem] lg:top-1/2 lg:-translate-y-1/2">

          <p className="flex items-center gap-[0.65rem] text-[0.6rem] font-bold uppercase tracking-[0.18em]">
            <span
              aria-hidden="true"
              className="h-px w-[1.4rem] bg-coral"
            />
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

          {!many && (
            <span className="sr-only">
              All products are shown.
            </span>
          )}
        </div>

        {/* PRODUCT CARDS AREA */}
        <div className="overflow-x-auto lg:overflow-visible">

          <div className="relative h-[22rem] min-w-[49rem] lg:absolute lg:left-[15rem] lg:right-[1rem] lg:top-[0.8rem] lg:min-w-0">

            {/* LEFT AND RIGHT SLIDER BUTTONS */}
            <div
              style={{ top: "66%" }}
              className="pointer-events-none absolute left-0 -right-4 z-30 flex -translate-y-1/2 items-center justify-between px-[0.3rem]"
            >

              {/* PREVIOUS BUTTON */}
              <button
                type="button"
                aria-label="Previous products"
                onClick={() => step(-1)}
                className="pointer-events-auto grid h-[2.8rem] w-[2.8rem] shrink-0 place-items-center rounded-full bg-white text-black shadow-[0_0.2rem_0.8rem_rgb(0_0_0/0.16)] transition-all duration-300 hover:scale-110 hover:bg-coral hover:text-white"
              >
                <Icon
                  name="arrowLeft"
                  className="h-[1.1rem] w-[1.1rem]"
                  strokeWidth={2.2}
                />
              </button>

              {/* NEXT BUTTON */}
              <button
                type="button"
                aria-label="Next products"
                onClick={() => step(1)}
                className="pointer-events-auto grid h-[2.8rem] w-[2.8rem] shrink-0 place-items-center rounded-full bg-coral text-white shadow-[0_0.2rem_0.8rem_rgb(245_106_102/0.4)] transition-all duration-300 hover:scale-110"
              >
                <Icon
                  name="arrowRight"
                  className="h-[1.1rem] w-[1.1rem]"
                  strokeWidth={2.2}
                />
              </button>

            </div>

            {/* PRODUCT IMAGES AND LABELS */}
            {visible.map((p, i) => (
              <div key={`${p.image}-${i}`}>

                {/* PRODUCT IMAGE */}
                <Link href={`/products/${p.id}`} tabIndex={-1} aria-hidden="true">
                  <img
                    src={p.image}
                    alt={`${p.brand} ${p.name.join(" ")}`}
                    className={`absolute h-auto max-h-[85%] origin-bottom scale-[1.18] object-contain drop-shadow-[0_0.9rem_0.8rem_rgb(90_50_40/0.25)] ${slots[i].img}`}
                  />
                </Link>

                {/* PRODUCT LABEL */}
                <Link
                  href={`/products/${p.id}`}
                  className={`absolute z-10 top-[75.4%] flex min-h-[3.2rem] flex-col items-center justify-center rounded-[0.8rem] bg-white px-[0.6rem] py-[0.5rem] text-center shadow-[0_0.4rem_1rem_rgb(80_60_50/0.18)] ${slots[i].label}`}
                >
                  <span className="text-[0.74rem] font-extrabold leading-[1rem]">
                    {p.brand}
                  </span>

                  {p.name.map((l) => (
                    <span
                      key={l}
                      className="text-[0.66rem] font-medium leading-[0.9rem]"
                    >
                      {l}
                    </span>
                  ))}
                </Link>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}