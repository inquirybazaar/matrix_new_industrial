
"use client";

import { useState, useEffect } from "react";
import CtaButton from "@/components/CtaButton";
import Icon from "@/components/Icon";
import { hero } from "@/data/home";

export default function Hero() {
  const slides = [
    {
      image: hero.images.pinkBox,
      alt: "Matrix Tissues pink facial tissue box",
    },
    {
      image: hero.images.greenBox,
      alt: "Matrix Tissues green facial tissue box",
    },
    {
      image: hero.images.napkins,
      alt: "Matrix Tissues napkins",
    },
    {
      image: hero.images.roll,
      alt: "Matrix Tissues toilet roll",
    },
  ];

  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setSlide((current) => (current + 1) % slides.length);
  };

  const prevSlide = () => {
    setSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  return (
    <section
      id="top"
      className="relative isolate min-h-[560px] overflow-hidden bg-[#356a52] bg-cover bg-center bg-no-repeat sm:min-h-[620px] lg:min-h-[680px] xl:min-h-[720px]"
      style={{
        backgroundImage: `url("${slides[slide].image}")`,
      }}
    >
      {/* Dark Overlay */}
      {/* Dark Overlay */}
<div className="pointer-events-none absolute inset-0 z-0 bg-black/45 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/65 lg:via-black/35 lg:via-40% lg:to-transparent" />

      {/* Left Content */}
      <div className="relative z-10 px-5 pb-24 pt-9 lg:absolute lg:left-[7.8%] lg:top-[7%] lg:p-0">

        <p className="text-[0.6rem] font-bold uppercase tracking-[0.17em] text-white">
          {hero.eyebrow}
        </p>

        <h1 className="mt-[0.5rem] font-serif text-[2.1rem] font-bold leading-[1.1] text-white lg:text-[2.5rem] lg:leading-[2.4rem]">
          {hero.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-[0.6rem] max-w-[22rem] text-[0.78rem] font-medium leading-[1.3] text-white lg:max-w-[15.6rem] lg:text-[0.72rem] lg:leading-[0.95rem]">
          {hero.text}
        </p>

        <CtaButton
          href={hero.cta.href}
          className="mt-[0.75rem] !px-[1.1rem] !py-[0.55rem] !text-[0.66rem]"
        >
          {hero.cta.label}
        </CtaButton>

        {/* Highlights */}
        <ul className="mt-[0.9rem] flex divide-x divide-white/40">
          {hero.highlights.map((h, i) => (
            <li
              key={h.icon}
              className={`flex flex-col items-center gap-[0.3rem] px-[0.85rem] text-center text-[0.58rem] font-semibold leading-[0.7rem] text-white ${
                i === 0 ? "pl-0" : ""
              }`}
            >
              <Icon
                name={h.icon}
                className="h-[1.35rem] w-[1.35rem]"
                strokeWidth={1.3}
              />

              <span className="flex-nowrap">
                {h.label.map((l) => (
                  <span key={l} >
                    {l}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-[0.8rem] left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white/90 px-3 py-2 shadow-md lg:left-[72%] lg:bottom-[72px]">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-6 w-6 items-center justify-center rounded-full text-[#356a52] transition hover:bg-[#356a52] hover:text-white"
        >
          <Icon name="chevron-left" className="h-4 w-4" />
        </button>

        <div
          role="group"
          aria-label="Hero slides"
          className="flex items-center gap-2"
        >
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === slide}
              onClick={() => setSlide(i)}
              className={`h-[0.4rem] rounded-full transition-all duration-300 ${
                i === slide
                  ? "w-5 bg-[#356a52]"
                  : "w-[0.4rem] bg-[#356a52]/40 hover:bg-[#356a52]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-6 w-6 items-center justify-center rounded-full text-[#356a52] transition hover:bg-[#356a52] hover:text-white"
        >
          <Icon name="chevron-right" className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
