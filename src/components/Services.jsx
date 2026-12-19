import Image from "next/image";
import { categories, services } from "@/data/home";

// How high each tile floats above the tilted floor.
const lift = ["[transform:translateZ(20px)]", "[transform:translateZ(70px)]", "[transform:translateZ(50px)]", "[transform:translateZ(5px)]"];

export default function Services() {
  return (
    <section id="services" className="overflow-hidden bg-tint">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h2 className="font-display text-4xl font-bold">Support after the sale</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.title} className="border-t-2 border-enamel pt-3">
                <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-1 text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Isometric wall of close-up images */}
        <div aria-hidden="true" className="flex justify-center py-10 [perspective:1400px] sm:py-20">
          <div className="grid w-[72%] grid-cols-2 gap-4 [transform-style:preserve-3d] [transform:rotateX(48deg)_rotateZ(-38deg)]">
            {categories.map((c, i) => (
              <div key={c.id} className={`relative aspect-square ${lift[i]}`}>
                <div className="absolute inset-0 overflow-hidden rounded-lg border-4 border-white shadow-[-18px_24px_30px_-10px_rgb(20_60_54/0.4)] transition-transform duration-300 hover:[transform:translateZ(45px)] motion-reduce:transition-none">
                  <Image src={`/machines/${c.id}-detail.jpg`} alt="" fill sizes="240px" className="object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
