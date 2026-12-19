"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, sizing } from "@/data/home";

export default function SizingGuide() {
  const [activeId, setActiveId] = useState(categories[0].id);
  const active = categories.find((c) => c.id === activeId);

  return (
    <section id="sizing" className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
      <h2 className="font-display text-4xl font-bold">Sizing guide</h2>
      <p className="mt-3 max-w-lg text-muted">Work these out before you ask for a price.</p>

      <div role="group" aria-label="Machine type" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-line">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === activeId}
            onClick={() => setActiveId(c.id)}
            className="-mb-px border-b-4 border-transparent pb-3 font-semibold text-muted hover:text-ink aria-pressed:border-enamel aria-pressed:text-ink"
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
        <dl aria-live="polite">
          {sizing[activeId].map(([term, text]) => (
            <div key={term} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
              <dt className="font-display text-xl font-semibold">{term}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line shadow-[18px_18px_0_0_var(--color-tint)]">
          <Image src={active.image} alt={active.name} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
