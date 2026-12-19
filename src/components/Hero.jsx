"use client";

import { useState } from "react";
import MachineStack from "@/components/MachineStack";
import { categories } from "@/data/home";

export default function Hero() {
  const [activeId, setActiveId] = useState(categories[0].id);
  const active = categories.find((c) => c.id === activeId);

  return (
    <section id="top" className="overflow-hidden border-b border-line bg-tint">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-2 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Machines for the work on your floor
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Presses, lathes, compressors and conveyors. Tell us the job and we
            will match the machine to it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="rounded bg-signal px-6 py-3 font-semibold text-ink hover:brightness-95">
              Request a quote
            </a>
            <a href="#machines" className="rounded border border-enamel px-6 py-3 font-semibold text-enamel hover:bg-surface">
              View machines
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <MachineStack items={categories} activeId={activeId} onSelect={setActiveId} />

          <div role="group" aria-label="Choose a machine type" className="flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={c.id === activeId}
                onClick={() => setActiveId(c.id)}
                className="rounded border border-line bg-surface px-3 py-1.5 text-sm font-medium hover:border-enamel aria-pressed:border-enamel aria-pressed:bg-enamel aria-pressed:text-white"
              >
                {c.name}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="mt-4 min-h-20 text-center">
            <p>{active.use}</p>
            <p className="mt-1 text-sm text-muted">To quote it we need: {active.askFor.toLowerCase()}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
