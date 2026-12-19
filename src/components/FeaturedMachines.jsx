import Image from "next/image";
import { machines } from "@/data/home";

export default function FeaturedMachines() {
  return (
    <section id="machines" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
        <h2 className="font-display text-4xl font-bold">Featured machines</h2>
        <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:[perspective:1600px]">
          {machines.map((m) => (
            <li
              key={m.model}
              className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-[0_28px_40px_-24px_rgb(20_60_54/0.45)] transition-transform duration-300 motion-reduce:transition-none lg:[transform:rotateY(12deg)] lg:nth-2:[transform:translateZ(-50px)_rotateY(4deg)] lg:nth-3:[transform:translateZ(-50px)_rotateY(-4deg)] lg:nth-4:[transform:rotateY(-12deg)] lg:hover:[transform:translateZ(30px)] lg:focus-within:[transform:translateZ(30px)]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={`/machines/${m.type}.jpg`}
                  alt={m.model}
                  fill
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-line p-5">
                <h3 className="font-display text-2xl font-semibold">{m.model}</h3>
                <dl className="mt-3 mb-5">
                  {m.specs.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 border-b border-line py-2">
                      <dt className="text-muted">{label}</dt>
                      <dd className="font-medium tabular-nums">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#quote" className="mt-auto rounded border border-ink px-4 py-2.5 text-center font-semibold hover:bg-ink hover:text-white">
                  Get price for this model
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
