"use client";

import Image from "next/image";

// Position of each card, by how many places it sits after the active one.
const places = [
  "z-30 [transform:translate3d(0,0,60px)]",
  "z-20 brightness-[.95] [transform:translate3d(52%,-12%,-200px)_rotateY(-48deg)]",
  "z-10 brightness-[.9] [transform:translate3d(0,-30%,-380px)]",
  "z-20 brightness-[.95] [transform:translate3d(-52%,-12%,-200px)_rotateY(48deg)]",
];

export default function MachineStack({ items, activeId, onSelect }) {
  const activeIndex = items.findIndex((item) => item.id === activeId);

  // Tilt the whole stack towards a mouse pointer.
  function tilt(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.firstChild.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 12}deg)`;
  }

  function reset(event) {
    event.currentTarget.firstChild.style.transform = "";
  }

  return (
    <div className="px-[6%] pt-16 pb-8 [perspective:1100px]" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="relative mx-auto aspect-[4/3] w-[68%] transition-transform duration-200 ease-out [transform-style:preserve-3d] motion-reduce:transition-none">
        {items.map((item, i) => {
          const place = (i - activeIndex + items.length) % items.length;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              tabIndex={-1}
              aria-hidden="true"
              className={`absolute inset-0 cursor-pointer overflow-hidden rounded-lg border border-line bg-surface shadow-[0_30px_45px_-18px_rgb(20_60_54/0.45)] transition-[transform,filter] duration-500 motion-reduce:transition-none ${places[place]}`}
            >
              <Image src={item.image} alt="" fill loading="eager" sizes="(min-width: 1024px) 440px, 80vw" className="object-cover" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
