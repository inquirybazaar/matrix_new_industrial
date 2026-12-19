import Image from "next/image";
import { categories } from "@/data/home";

export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-full px-16 py-16 lg:py-24">
      <h2 className="font-display text-4xl font-bold">Browse by category</h2>
      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {categories.map((c) => (
          <li key={c.id} className="group grid overflow-hidden rounded-lg border border-line bg-surface sm:grid-cols-[2fr_3fr]">
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
              <Image
                src={`/machines/${c.id}-detail.jpg`}
                alt=""
                fill
                sizes="(min-width: 768px) 240px, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none"
              />
            </div>
            <div className="flex flex-col items-start p-5">
              <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
              <p className="mt-2 mb-4 text-muted">{c.use}</p>
              <a href="#quote" className="mt-auto font-semibold underline decoration-signal decoration-2 underline-offset-4">
                Ask about {c.name.toLowerCase()}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
