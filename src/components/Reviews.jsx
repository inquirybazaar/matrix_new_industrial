"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { reviews } from "@/data/home";

export default function Reviews() {
  const [i, setI] = useState(0);
  const r = reviews[i];

  return (
    <section id="reviews" aria-label="Customer reviews" className="relative rounded-[1.5rem] bg-[linear-gradient(120deg,#fde3e0,#fff4f2_70%)] px-5 py-6 lg:h-[8.45rem] lg:w-[30.9rem] lg:py-0 lg:pl-[3.5rem] lg:pr-0">
      <div className="flex flex-col gap-4 lg:h-full lg:flex-row lg:items-center lg:gap-0">
        <div className="lg:w-[8.4rem] lg:shrink-0">
          <p className="text-[0.5rem] font-bold uppercase tracking-[0.17em]">Customer Reviews</p>
          <h2 className="mt-[0.45rem] text-[1.1rem] font-extrabold leading-[1.15rem] tracking-tight">
            What Our<br />Customers Say
          </h2>
        </div>

        <div className="relative lg:ml-[0.4rem] lg:w-[15.9rem]">
          <figure aria-live="polite" className="relative h-[6.35rem] rounded-[0.9rem] bg-white px-[1.25rem] pt-[0.7rem] shadow-[0_0.4rem_1rem_-0.4rem_rgb(180_90_90/0.35)]">
            <Icon name="quote" className="absolute left-[1rem] top-[0.75rem] h-[1.1rem] w-[1.1rem] fill-coral text-coral" strokeWidth={0} />
            <blockquote className="pl-[1.1rem] text-[0.6rem] font-medium leading-[0.85rem]">“{r.quote}”</blockquote>
            <figcaption className="absolute bottom-[0.55rem] left-[1rem] flex items-center gap-[0.55rem]">
              {/* IMAGE SLOT */}
              <img src={r.avatar} alt="" className="h-[2.2rem] w-[2.2rem] rounded-full object-cover" />
              <span className="text-[0.58rem] font-bold leading-[0.75rem]">
                {r.name}
                <span className="block font-medium">{r.role}</span>
              </span>
              <span className="ml-[1.4rem] flex gap-[0.1rem]" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Icon key={s} name="star" className="h-[0.62rem] w-[0.62rem] fill-star text-star" strokeWidth={0} />
                ))}
              </span>
            </figcaption>
          </figure>
          <div className="mt-[0.55rem] flex justify-center gap-[0.3rem]" role="group" aria-label="Review pages">
            {reviews.map((_, d) => (
              <button key={d} type="button" aria-label={`Review ${d + 1}`} aria-current={d === i} onClick={() => setI(d)} className={`h-[0.4rem] w-[0.4rem] rounded-full border ${d === i ? "border-coral bg-coral" : "border-black/30 bg-white"}`} />
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Next review"
          onClick={() => setI((i + 1) % reviews.length)}
          className="grid h-[1.4rem] w-[1.4rem] place-items-center self-start rounded-full bg-white shadow-[0_0.15rem_0.4rem_rgb(0_0_0/0.18)] lg:ml-[0.7rem] lg:mt-[0.4rem] lg:self-center"
        >
          <Icon name="arrowRight" className="h-[0.7rem] w-[0.7rem]" strokeWidth={2.4} />
        </button>
      </div>
    </section>
  );
}
