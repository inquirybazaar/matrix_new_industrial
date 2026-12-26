import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"], weight: "800" });

/* Product cut-outs (transparent WebP/PNG) in /public. Check every path. */
const IMG = {
  face: "/images/cat-facial_.webp",
  napkins: "/images/cat-kitchen_.webp",
  roll: "/images/cat-toilet_.webp",
  butter: "/images/butter_p.webp",
  towels: "/images/kitchen-towel.webp", // placeholder: green twin pack
  pinkPack: "/images/toilet-pack.webp", // placeholder: pink pack
  cling: "/images/cling-film.webp", // placeholder: cling film
};

/* Each entry is a label followed by the picture to its right */
const TOP = [
  ["Paper napkins", IMG.napkins],
  ["Kitchen towels", IMG.towels],
  ["Toilet rolls", IMG.roll],
  ["Butter paper", IMG.butter],
  ["Cling film", IMG.cling],
  ["Face tissue", IMG.face],
];

const BOTTOM = [
  ["Printed with your name", IMG.napkins],
  ["Homes", IMG.pinkPack],
  ["Hotels", IMG.face],
  ["Restaurants", IMG.butter],
  ["Made in Delhi since 2008", IMG.roll],
];

function Group({ items, hidden }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {/* listed twice so one group is always wider than the screen */}
      {[...items, ...items].map(([text, image], i) => (
        <li key={i} aria-hidden={i >= items.length || undefined} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap text-[20px] leading-none lg:text-[34px]">{text}</span>
          <img
            src={image}
            alt=""
            className="mx-[14px] h-[50px] w-[58px] object-contain lg:mx-[26px] lg:h-[84px] lg:w-[96px]"
          />
        </li>
      ))}
    </ul>
  );
}

function Ribbon({ items, className, reverse = false }) {
  return (
    <div className={`absolute -left-[5%] flex h-[54px] w-[110%] items-center lg:h-[90px] ${className}`}>
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        <Group items={items} />
        <Group items={items} hidden />
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      aria-label="Product highlights"
      className={`${figtree.className} relative h-[180px] overflow-hidden bg-white lg:h-[300px]`}
    >


      {/* Pink sits underneath and slopes down to the right */}
      <Ribbon
        items={BOTTOM}
        reverse
        className="top-[95px] rotate-[1.6deg] bg-[#c5125e] text-white lg:top-[155px]"
      />
      {/* Yellow sits on top and rises to the right */}
      <Ribbon
        items={TOP}
        className="top-[35px] z-10 -rotate-[2.2deg] bg-[#ffb225] text-[#1c1a1a] lg:top-[58px]"
      />
    </section>
  );
}