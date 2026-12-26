"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"] });

// Put transparent PNG/WebP cut-outs in /public/hero/ (or change these paths).
const cards = {
  face: {
    title: "Face tissue",
    text: "50 to 200 pulls",
    href: "/products/face-tissue",
    image: "/images/cat-facial_.webp",
    bg: "bg-[#0e8077] text-white",
    img: "w-[65%] right-0 top-[101px]",
    place: "lg:col-start-1 lg:row-start-1",
  },
  napkins: {
    title: "Paper napkins",
    text: "1, 2 and 3 ply, 23 to 40 cm",
    href: "/products/paper-napkins",
    image: "/images/cat-kitchen_.webp",
    bg: "bg-[#c5125e] text-white",
    img: "w-[59%] right-0 top-[106px]",
    place: "lg:col-start-1 lg:row-start-2",
  },
  rolls: {
    title: "Toilet rolls",
    text: "Singles, jumbo and multi-packs",
    href: "/products/toilet-rolls",
    image: "/images/cat-toilet_.webp",
    bg: "bg-[#ffb225] text-[#1c1a1a]",
    img: "w-[65%] right-0 top-[108px]",
    place: "lg:col-start-3 lg:row-start-1",
  },
  wrapping: {
    title: "Food wrapping",
    text: "Butter paper, foil and cling film",
    href: "/products/food-wrapping",
    image: "/images/butter_p.webp",
    bg: "bg-[#0a6fa3] text-white",
    img: "w-[71%] right-[11%] top-[144px]",
    place: "lg:col-start-3 lg:row-start-2",
  },
};

// Add more slides here to turn the centre panel into a carousel.
const slides = [
  {
    title: "Tissue, towels and napkins, made in Delhi",
    text: "Matrix Tissues makes the Papyrus range for homes, restaurants and hotels. Buy by the carton, or have it made with your logo.",
    images: ["/images/cat-kitchen_.webp", "/images/cat-toilet_.webp"],
  },
];

function Arrow() {
  return (
    <svg width="17" height="14" viewBox="0 0 17 14" fill="none" aria-hidden="true">
      <path d="M1 7h14M9.5 1.5 15 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CategoryCard({ title, text, href, image, bg, img, place }) {
  return (
    <Link href={href} className={`group relative isolate block h-[290px] overflow-hidden rounded-[18px] ${bg} ${place}`}>
      <span aria-hidden="true" className="absolute left-[38%] top-[92px] -z-10 size-[296px] rounded-full bg-white/[0.12]" />
      <img
        src={image}
        alt=""
        className={`pointer-events-none absolute -z-10 h-auto drop-shadow-xl transition-transform duration-300 group-hover:scale-105 ${img}`}
      />
      <div className="px-[21px] pt-[20px]">
        <h2 className="text-[20px] font-extrabold leading-[32px] xl:text-[26px]">{title}</h2>
        <p className="mt-[5px] text-[13px] font-medium leading-[20px] xl:text-[15px]">{text}</p>
      </div>
      <span className="absolute bottom-[25px] left-[21px] flex items-center gap-[8px] text-[15px] font-bold leading-[20px]">
        See range <Arrow />
      </span>
    </Link>
  );
}

export default function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className={`${figtree.className} bg-white px-[16px] pb-[32px] pt-[12px]`}>
      <div className="mx-auto grid max-w-[1559px] grid-cols-2 gap-[12px] lg:grid-cols-[379fr_777fr_379fr] lg:grid-rows-[290px_290px]">
        {/* Centre panel */}
        <div className="relative isolate col-span-2 min-h-[560px] overflow-hidden rounded-[18px] bg-[#d41420] text-white lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-0">
          <span aria-hidden="true" className="absolute left-[26%] top-[180px] -z-10 size-[680px] rounded-full bg-[#a90d17]" />

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="absolute right-[14px] top-[14px] z-10 grid size-[44px] place-items-center rounded-full bg-white/20 transition hover:bg-white/30"
          >
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
              {paused ? (
                <path d="M2 1.5v13L13 8z" />
              ) : (
                <>
                  <rect x="2" y="1" width="2" height="14" rx="1" />
                  <rect x="10" y="1" width="2" height="14" rx="1" />
                </>
              )}
            </svg>
          </button>

          <div className="px-[24px] pt-[64px] sm:px-[44px] lg:pt-[44px]">
            <h1 className="max-w-[33rem] text-[clamp(2rem,2.65vw,3.125rem)] font-extrabold leading-[1.12] tracking-[-0.01em]">
              {slide.title}
            </h1>
            <p className="mt-[14px] max-w-[450px] text-[15px] leading-[1.56] xl:text-[17px]">{slide.text}</p>
            <div className="mt-[20px] flex flex-wrap gap-[10px]">
              <Link href="/products" className="flex h-[46px] items-center rounded-full bg-white px-[22px] text-[15px] font-bold text-[#1c1a1a] transition hover:bg-white/90">
                See all products
              </Link>
              <Link href="/custom-printing" className="flex h-[46px] items-center rounded-full bg-[#1c1a1a] px-[22px] text-[15px] font-bold text-white transition hover:bg-black">
                Print my logo
              </Link>
            </div>
          </div>

          <img src={slide.images[0]} alt="Papyrus paper napkins" className="pointer-events-none absolute left-[20%] top-[440px] h-auto w-[56%] drop-shadow-xl lg:left-[25%] lg:top-[390px] lg:w-[38.5%]" />
          <img src={slide.images[1]} alt="Papyrus toilet rolls" className="pointer-events-none absolute left-[60%] top-[437px] h-auto w-[54%] drop-shadow-xl lg:left-[59%] lg:top-[390px] lg:w-[38%]" />
        </div>

        {Object.entries(cards).map(([key, card]) => (
          <CategoryCard key={key} {...card} />
        ))}
      </div>
    </section>
  );
}