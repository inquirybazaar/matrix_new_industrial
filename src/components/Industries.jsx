"use client";

import { useEffect, useRef, useState } from "react";

const DESIGN_WIDTH = 1672; // desktop artboard width in px
const MOBILE_ZOOM = 0.8;

const cards = [
  {
    no: "01",
    title: ["Hotels &", "Restaurants"],
    text: ["Hygienic & premium tissue", "solutions for a superior", "guest experience."],
    image: "/industries/1_.webp",
    dark: true,
    bg: "bg-[#8a7a62]",
    overlay:
      "linear-gradient(90deg, rgb(36 69 48 / .95) 0%, rgb(40 74 52 / .92) 36%, rgb(40 74 52 / .4) 50%, rgb(40 74 52 / 0) 64%)",
    box: "lg:left-[414px] lg:top-[65px] lg:w-[793px] lg:h-[471px]",
    blurPos: "left-0 top-0 w-[390px] h-[275px] rounded-br-[38px]",
    gradient: "linear-gradient(100deg, #000000 0%, #1c1c1c 50%, #4a4a4a 100%)",
    numberPos: "left-[56px] top-[43px]",
    titlePos: "left-[56px] top-[83px] text-[46px] leading-[43px]",
    textPos: "left-[56px] top-[183px] text-[17px] leading-[21.5px]",
  },
  {
    no: "02",
    title: ["Hospitals &", "Healthcare"],
    text: ["Safe, soft and", "hygienic tissues for", "a healthier environment."],
    image: "/industries/2_.webp",
    dark: false,
    bg: "bg-[#e4ebea]",
    overlay:
      "linear-gradient(90deg, rgb(240 243 242 / .96) 0%, rgb(240 243 242 / .85) 42%, rgb(240 243 242 / 0) 78%)",
    box: "lg:left-[1222px] lg:top-[65px] lg:w-[423px] lg:h-[514px]",
    blurPos: "left-0 top-0 w-[310px] h-[255px] rounded-br-[38px]",
    gradient: "linear-gradient(100deg, #000000 0%, #1c1c1c 50%, #4a4a4a 100%)",
    numberPos: "left-[56px] top-[42px]",
    titlePos: "left-[56px] top-[85.5px] text-[36px] leading-[35px]",
    textPos: "left-[56px] top-[167.5px] text-[16px] leading-[20.5px]",
  },
  {
    no: "03",
    title: ["Corporate", "Offices"],
    text: ["Everyday hygiene", "and comfort for", "modern workplaces."],
    image: "/industries/3.webp",
    dark: true,
    bg: "bg-[#8fa398]",
    overlay:
      "linear-gradient(90deg, rgb(61 98 76 / .95) 0%, rgb(61 98 76 / .88) 34%, rgb(61 98 76 / .35) 52%, rgb(61 98 76 / 0) 68%)",
    box: "lg:left-[389px] lg:top-[553px] lg:w-[483px] lg:h-[329px]",
    blurPos: "left-0 top-0 w-[265px] h-[225px] rounded-br-[38px]",
    gradient: "linear-gradient(100deg, #000000 0%, #1c1c1c 50%, #4a4a4a 100%)",
    numberPos: "left-[40px] top-[22px]",
    titlePos: "left-[40px] top-[63px] text-[35px] leading-[34px]",
    textPos: "left-[40px] top-[141.5px] text-[15px] leading-[18.5px]",
  },
  {
    no: "04",
    title: ["Industrial &", "Manufacturing"],
    text: ["Reliable tissue solutions", "for large-scale and", "workforce use."],
    image: "/industries/4_.webp",
    dark: false,
    bg: "bg-[#d9d9d4]",
    blob: true, // pink wave at the bottom-right of this card
    overlay:
      "linear-gradient(90deg, rgb(250 238 233 / 0) 36%, rgb(250 238 233 / .93) 62%, rgb(250 238 233) 100%)",
    box: "lg:left-[1111px] lg:top-[598px] lg:w-[534px] lg:h-[284px]",
    blurPos: "right-0 top-0 w-[264px] h-[225px] rounded-bl-[38px]",
    gradient: "linear-gradient(100deg, #000000 0%, #1c1c1c 50%, #4a4a4a 100%)",
    numberPos: "left-[306px] top-[20px]",
    titlePos: "left-[300px] top-[60.5px] text-[29px] leading-[31px]",
    textPos: "left-[300px] top-[138px] text-[15.5px] leading-[20px]",
  },
];

function IndustryCard({ card }) {
  return (
    <a
      href="#contact"
      aria-label={card.title.join(" ")}
      className={`group relative block h-[340px] w-full overflow-hidden rounded-[38px] lg:absolute ${card.bg} ${card.box}`}
    >
      <img
        src={card.image}
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* <span aria-hidden="true" className="absolute inset-0" style={{ background: card.overlay }} /> */}

      {card.blob && (
        <svg
          aria-hidden="true"
          viewBox="0 0 534 284"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <path d="M309 284 C 382 284, 404 268, 432 238 C 470 198, 500 190, 534 187 L534 284 Z" fill="#f6a393" />
        </svg>
      )}

      {/* backdrop blur panel behind the text */}
      <span
        aria-hidden="true"
        className={`absolute backdrop-blur-[6px] bg-white/30 ${card.blurPos}`}
      />

      {/* "01 ———" */}
      <span
        style={{ backgroundImage: card.gradient }}
        className={`absolute flex h-[34px] items-center gap-[17px] bg-clip-text text-[28px] font-semibold text-transparent ${card.numberPos}`}
      >
        {card.no}
        <span aria-hidden="true" className="block h-[1.6px] w-[50px]" style={{ backgroundImage: card.gradient }} />
      </span>

      <h3
        style={{ backgroundImage: card.gradient }}
        className={`absolute bg-clip-text font-bold tracking-[-0.005em] text-transparent ${card.titlePos}`}
      >
        {card.title.map((line) => (
          <span key={line} className="block whitespace-nowrap">{line}</span>
        ))}
      </h3>

      <p
        style={{ backgroundImage: card.gradient }}
        className={`absolute bg-clip-text font-semibold text-transparent ${card.textPos}`}
      >
        {card.text.map((line) => (
          <span key={line} className="block whitespace-nowrap">{line}</span>
        ))}
      </p>
    </a>
  );
}

function StatTile() {
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-[38px] bg-[linear-gradient(170deg,#7ba684_0%,#6a9373_55%,#5f8a69_100%)] text-white lg:absolute lg:left-[884px] lg:top-[541px] lg:h-[341px] lg:w-[216px] mt-2">
      <span className="absolute left-[32px] top-[34px] text-[118px] font-bold leading-[118px]">4+</span>

      <p className="absolute left-[47px] top-[149.5px] text-[29px] font-semibold leading-[31px]">
        <span className="block">Key</span>
        <span className="block">Industries</span>
        <span className="block">Served</span>
      </p>

      <span
        aria-hidden="true"
        className="absolute left-[47px] top-[264px] block h-[1.6px] w-[134px] bg-[linear-gradient(90deg,rgb(255_255_255/.75),rgb(255_255_255/.08))]"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="absolute left-[46px] top-[281px] h-[36px] w-[36px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
        <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
        <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
      </svg>
    </div>
  );
}

export default function Industries() {
  const sectionRef = useRef(null);
  const [zoom, setZoom] = useState(MOBILE_ZOOM);

  // Every size in this file is written in plain px at the 1672px design width.
  // This one value scales the whole thing: 0.8 on mobile, fit-to-width on desktop.
  useEffect(() => {
    const section = sectionRef.current;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => setZoom(desktop.matches ? section.clientWidth / DESIGN_WIDTH : MOBILE_ZOOM);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="industries" className="relative bg-[#fcf7f3]">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap');`}</style>

      <div
        style={{ zoom }}
        className="relative flex flex-col gap-[25px] px-[25px] py-[60px] lg:block lg:h-[941px] lg:w-[1672px] lg:p-0"
      >
        {/* ───────── Left column ───────── */}
        <div className="flex flex-col items-start gap-[25px] lg:contents">
          {/* eyebrow */}
          <p className="flex h-[32px] items-center gap-[26px] text-[21px] font-bold uppercase tracking-[0.07em] text-[#1f4d37] lg:absolute lg:left-[45px] lg:top-[115px] lg:w-[340px]">
            <span>
              <span className="text-[#ea6652]">02 /</span> Industries
            </span>
            <span aria-hidden="true" className="block h-[1.6px] w-[96px] bg-[#2b5a41]" />
          </p>

          {/* heading */}
          <h2 className="text-[74px] tracking-[-0.015em] lg:absolute lg:left-[38px] lg:top-[205px] lg:w-[380px]">
            <span className="block font-bold leading-[77px] text-[#1f4d37]">Tissue</span>
            <span className="block font-bold leading-[77px] text-[#1f4d37]">solutions</span>
            <span className="block bg-[linear-gradient(95deg,#ee6657_0%,#f4877a_55%,#f8a99d_100%)] bg-clip-text pr-[12px] font-semibold italic leading-[70px] text-transparent">
              for every
            </span>
            <span className="block bg-[linear-gradient(95deg,#ee6657_0%,#f4877a_55%,#f8a99d_100%)] bg-clip-text pr-[12px] text-[60px] font-semibold italic leading-[70px] text-transparent">
              environment
            </span>
          </h2>

          {/* swoosh underline (desktop only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 300 45"
            className="hidden h-[45px] lg:absolute lg:left-[55px] lg:top-[500px] lg:block lg:w-[300px]"
          >
            <defs>
              <linearGradient id="ind-swoosh" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#ee6657" />
                <stop offset="1" stopColor="#f6a89c" stopOpacity=".35" />
              </linearGradient>
            </defs>
            <path d="M0 42 C 75 14, 195 5, 298 9 C 200 11, 90 22, 0 42 Z" fill="url(#ind-swoosh)" />
          </svg>

          {/* paragraph */}
          <p className="text-[21px] font-medium leading-[27.5px] text-[#34393a] lg:absolute lg:left-[45px] lg:top-[577px] lg:w-[340px]">
            <span className="block lg:whitespace-nowrap">Premium, hygienic and reliable</span>
            <span className="block lg:whitespace-nowrap">tissue products designed to meet</span>
            <span className="block lg:whitespace-nowrap">the needs of diverse industries.</span>
          </p>

          {/* button */}
          <a
            href="#contact"
            className="inline-flex h-[55px] items-center justify-between rounded-[3px] bg-[#285b3f] px-[25px] text-[17.5px] font-semibold text-white transition-colors hover:bg-[#ea6652] lg:absolute lg:left-[45px] lg:top-[707px] lg:w-[296px]"
          >
            <span className="whitespace-nowrap">Explore Industry Solutions</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ml-[14px] h-[22px] w-[22px]"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        {/* ───────── Right collage ───────── */}
        <IndustryCard card={cards[0]} />
        <IndustryCard card={cards[1]} />
        <IndustryCard card={cards[2]} />
        <StatTile />
        <IndustryCard card={cards[3]} />
      </div>
    </section>
  );
}