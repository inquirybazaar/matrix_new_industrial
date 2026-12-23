"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import { productRange } from "@/data/products";

const filters = [
  { id: "all", label: "All Products" },
  { id: "tissue", label: "Tissues" },
  { id: "kitchen", label: "Kitchen & Food Wrap" },
];

export default function ProductGrid() {
  const [filter, setFilter] = useState("all");
  const items = productRange.filter((p) => filter === "all" || p.group === filter);

  return (
    <section aria-label="Product range" className="mx-auto w-full max-w-[72rem] px-[1.25rem] py-[3rem]">
      <div className="flex flex-wrap justify-center gap-[0.6rem]">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`cursor-pointer rounded-full border px-[1.1rem] py-[0.5rem] text-[0.75rem] font-bold transition ${
              filter === f.id ? "border-forest bg-forest text-white" : "border-forest/30 text-forest hover:bg-mint/50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="mt-[2rem] grid gap-[1.25rem] sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li
            key={p.id}
            id={p.id}
            className="flex scroll-mt-[5rem] flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_0.8rem_1.6rem_-1.2rem_rgb(60_80_60/0.55)]"
          >
            <Link href={`/products/${p.id}`} tabIndex={-1}>
              <img src={p.image} alt={`Papyrus ${p.name}`} loading="lazy" className="aspect-[3/2] w-full object-cover" />
            </Link>
            <div className="flex flex-1 flex-col p-[1.2rem]">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-coral-dark">Papyrus®</p>
              <h2 className="mt-[0.3rem] text-[1.2rem] font-bold text-forest">
                <Link href={`/products/${p.id}`} className="hover:underline">{p.name}</Link>
              </h2>
              <p className="mt-[0.5rem] text-[0.78rem] font-medium leading-[1.25rem] text-muted">{p.text}</p>
              {p.tags.length > 0 && (
                <ul className="mt-[0.8rem] flex flex-wrap gap-[0.4rem]">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full bg-mint/60 px-[0.7rem] py-[0.2rem] text-[0.65rem] font-bold text-forest-deep">{t}</li>
                  ))}
                </ul>
              )}
              <div className="mt-auto flex flex-wrap items-center gap-[0.8rem] pt-[1rem]">
                <Link href={`/products/${p.id}`} className="text-[0.72rem] font-bold text-forest underline">
                  View details<span className="sr-only"> of {p.name}</span>
                </Link>
                <Link
                  href={`/contact?product=${encodeURIComponent(p.name)}#contact`}
                  className="inline-flex items-center gap-[0.4rem] rounded-full bg-coral px-[1.1rem] py-[0.55rem] text-[0.72rem] font-bold text-white transition hover:bg-coral-dark"
                >
                  Enquire now
                  <span className="sr-only"> about {p.name}</span>
                  <Icon name="arrowRight" className="h-[0.75rem] w-[0.75rem]" strokeWidth={2.2} />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
