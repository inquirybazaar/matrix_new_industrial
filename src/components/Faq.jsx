"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { faqs } from "@/data/home";

export default function Faq() {
  const [active, setActive] = useState(0); // highlighted row (pink)
  const [open, setOpen] = useState(null); // expanded row

  return (
    <section id="faq" aria-labelledby="faq-title" className="lg:w-[25rem] py-6">
      <h2 id="faq-title" className="text-[1.3rem] font-extrabold tracking-tight lg:mt-[0.3rem]">Frequently Asked Questions</h2>
      <ul className="mt-[1rem] space-y-[0.7rem]">
        {faqs.map((f, idx) => {
          const isOpen = open === idx;
          const isActive = active === idx;
          return (
            <li key={f.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  setActive(idx);
                  setOpen(isOpen ? null : idx);
                }}
                className={`flex min-h-[2.6rem] w-full items-center justify-between gap-[0.8rem] rounded-[0.7rem] px-[1rem] py-[0.5rem] text-left text-[0.78rem] font-bold shadow-[0_0.15rem_0.5rem_rgb(0_0_0/0.22)] transition-colors ${isActive ? "border border-[#f6bdb9] bg-[#fdd9d6]" : "bg-white"}`}
              >
                {f.q}
                <Icon name="chevron" className={`h-[1.1rem] w-[1.1rem] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} strokeWidth={2.4} />
              </button>
              {isOpen && <p className="mx-[0.4rem] mt-[0.5rem] rounded-[0.7rem] bg-white/80 px-[1rem] py-[0.8rem] text-[0.72rem] font-medium leading-[1.1rem] text-muted">{f.a}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}