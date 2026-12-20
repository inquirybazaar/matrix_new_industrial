"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { products } from "@/data/home";

// Product positions on the pedestal, in % of the stage (4 visible at a time).
const slots = [
  { img: "left-[8.9%] w-[20.4%] bottom-[27%]", label: "left-[12.4%] w-[12.2%]" },
  { img: "left-[32.7%] w-[19.5%] bottom-[24%]", label: "left-[35%] w-[13.9%]" },
  { img: "left-[55.4%] w-[14%] bottom-[27%]", label: "left-[58.3%] w-[12.4%]" },
  { img: "left-[72.2%] w-[23.7%] bottom-[29.4%]", label: "left-[79.4%] w-[13.4%]" },
];

export default function FeaturedProducts() {
  const [offset, setOffset] = useState(0);
  const visible = Array.from({ length: Math.min(4, products.length) }, (_, i) => products[(offset + i) % products.length]);
  const many = products.length > 4;
  const step = (d) => setOffset((o) => (o + d + products.length) % products.length);

  return (
    <section id="featured" className="relative">
      {/* `relative` here makes the absolute children measure from this centered container */}
      <div className="relative mx-auto grid w-full max-w-[64rem] gap-6 px-5 py-10 lg:block lg:h-[17.6rem] lg:p-0">
        <div className="relative z-10 lg:absolute lg:left-[3rem] lg:top-[3rem]">
          <p className="flex items-center gap-[0.55rem] text-[0.6rem] font-bold uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-[1.4rem] bg-coral" />
            Our Bestsellers
          </p>
          <h2 className="mt-[0.8rem] text-[1.8rem] font-extrabold leading-[1.2] tracking-tight">
            Featured<br />Products
          </h2>
          <p className="mt-[0.8rem] max-w-[9.5rem] text-[0.75rem] font-medium leading-[1.1rem] text-muted">
            Our most loved and high-performing tissue products.
          </p>
          <div className="mt-[1.2rem] flex gap-[0.8rem]">
            <button type="button" aria-label="Previous products" onClick={() => step(-1)} className="grid h-[2.4rem] w-[2.4rem] place-items-center rounded-full bg-white shadow-[0_0.2rem_0.6rem_rgb(0_0_0/0.15)]">
              <Icon name="arrowLeft" className="h-[1rem] w-[1rem]" strokeWidth={2.2} />
            </button>
            <button type="button" aria-label="Next products" onClick={() => step(1)} className="grid h-[2.4rem] w-[2.4rem] place-items-center rounded-full bg-coral text-white shadow-[0_0.2rem_0.6rem_rgb(245_106_102/0.5)]">
              <Icon name="arrowRight" className="h-[1rem] w-[1rem]" strokeWidth={2.2} />
            </button>
          </div>
          {!many && <span className="sr-only">All products are shown.</span>}
        </div>

        <div className="overflow-x-auto lg:overflow-visible">
          {/* Fluid stage: starts after the text (gap) and stretches to the container's right edge */}
          <div className="relative h-[16.6rem] min-w-[49rem] lg:absolute lg:left-[15rem] lg:right-[1rem] lg:top-[0.8rem] lg:min-w-0">
            <div aria-hidden="true" className="absolute inset-0 rounded-t-[50%] bg-[linear-gradient(180deg,#fbd9cf_0%,#fce8e2_55%,rgb(253_240_236/0)_100%)] [border-radius:62%_38%_0_0/100%_100%_0_0]" />
            <div aria-hidden="true" className="absolute bottom-0 left-0 h-[24%] w-full rounded-[50%/70%] bg-[#d9c8be] shadow-[0_0.6rem_1rem_-0.3rem_rgb(130_90_80/0.35)]" />
            <div aria-hidden="true" className="terrazzo absolute bottom-[6%] left-0 h-[27%] w-full rounded-[50%/65%]" />

            {visible.map((p, i) => (
              <div key={`${p.image}-${i}`}>
                {/* IMAGE SLOT */}
                <img
                  src={p.image}
                  alt={`${p.brand} ${p.name.join(" ")}`}
                  className={`absolute h-auto max-h-[68%] object-contain drop-shadow-[0_0.9rem_0.8rem_rgb(90_50_40/0.25)] ${slots[i].img}`}
                />
                <div className={`absolute top-[75.4%] flex min-h-[3.2rem] flex-col items-center justify-center rounded-[0.8rem] bg-white px-[0.6rem] py-[0.5rem] text-center shadow-[0_0.4rem_1rem_rgb(80_60_50/0.18)] ${slots[i].label}`}>
                  <span className="text-[0.74rem] font-extrabold leading-[1rem]">{p.brand}</span>
                  {p.name.map((l) => <span key={l} className="text-[0.66rem] font-medium leading-[0.9rem]">{l}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}