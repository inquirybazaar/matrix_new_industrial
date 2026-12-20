import Eyebrow from "@/components/Eyebrow";
import Icon from "@/components/Icon";
import { why } from "@/data/home";

// Card placement on the green band (lg+), in rem.
const placement = [
  "lg:left-[21.5rem] lg:top-[3.8rem] lg:h-[14.5rem] lg:w-[6.5rem]",
  "lg:left-[28.8rem] lg:top-[3.5rem] lg:h-[13.6rem] lg:w-[7.5rem]",
  "lg:left-[37.1rem] lg:top-[1.6rem] lg:h-[15.6rem] lg:w-[7.5rem]",
  "lg:left-[45.4rem] lg:top-[3.5rem] lg:h-[13.4rem] lg:w-[7.2rem]",
  "lg:left-[53.4rem] lg:top-[3.3rem] lg:h-[14.2rem] lg:w-[6.9rem]",
];

const shapes = {
  hex: "M50 3 L96 22 L96 80 L50 97 L4 80 L4 22 Z",
  shield: "M10 20 Q10 8 24 8 H76 Q90 8 90 20 V78 Q90 92 50 96 Q10 92 10 78 Z",
  house: "M50 4 L92 28 V82 Q92 96 78 96 H22 Q8 96 8 82 V28 Z",
};

function Card({ item, index }) {
  const pink = item.tone === "pink";
  const id = `why-${index}`;
  return (
    <li className={`relative mx-auto h-[12rem] w-[9rem] lg:absolute lg:mx-0 ${placement[index]}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full drop-shadow-[0_0.5rem_0.7rem_rgb(0_40_20/0.28)]" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={pink ? "#fbe3dd" : "#f2f8f1"} />
            <stop offset="1" stopColor={pink ? "#f6d2c8" : "#dbe9d9"} />
          </linearGradient>
        </defs>
        <path d={shapes[item.shape]} fill={`url(#${id})`} stroke={`url(#${id})`} strokeWidth="7" strokeLinejoin="round" opacity="0.96" />
      </svg>
      <div className="relative flex h-full flex-col items-center justify-center px-[0.9rem] py-[0.6rem] text-center text-ink">
        <Icon name={item.icon} className={`h-[2.6rem] w-[2.6rem] ${pink ? "text-coral" : "text-forest"}`} strokeWidth={1.3} />
        <h3 className="mt-[0.8rem] text-[0.8rem] font-extrabold leading-[1rem]">
          {item.title.map((l) => <span key={l} className="block">{l}</span>)}
        </h3>
        <p className="mt-[0.6rem] text-[0.62rem] font-medium leading-[0.88rem]">{item.text}</p>
      </div>
    </li>
  );
}

export default function WhyChoose() {
  return (
    <section id="why" className="relative mt-[2rem] text-white">
      <div className="relative lg:h-[21rem]">
        <svg viewBox="0 0 1024 190" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="why-bg" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#2c5e45" />
              <stop offset="0.5" stopColor="#3d7557" />
              <stop offset="1" stopColor="#4a8265" />
            </linearGradient>
            <linearGradient id="why-cloth" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#dfe8e3" />
            </linearGradient>
          </defs>
          <path d="M0 12C200 32 330 0 520 8C720 17 860 -6 1024 22V176C860 192 760 160 560 172C380 184 200 166 0 182Z" fill="url(#why-bg)" />
          <path d="M0 120C60 118 110 150 170 190H0Z" fill="#fff" opacity="0.08" />
          <path d="M880 18C950 0 990 8 1024 22V70C970 40 930 36 880 18Z" fill="#fff" opacity="0.1" />
          <path d="M200 190C250 150 330 118 405 128C455 135 485 116 525 108L538 138C505 162 455 176 425 190Z" fill="url(#why-cloth)" />
          <path d="M250 190C300 160 360 140 420 148C460 154 490 140 520 130L530 140C495 160 450 176 420 190Z" fill="#fff" opacity="0.55" />
          <path d="M355 58Q440 30 527 23Q600 9 655 5Q720 9 784 23Q870 30 950 60" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="527" cy="23" r="3" fill="#f56a66" />
          <circle cx="784" cy="23" r="3" fill="#f56a66" />
          <circle cx="655" cy="5" r="3.2" fill="#fff" />
        </svg>

        <div className="relative mx-auto grid w-full max-w-[64rem] gap-12 px-5 py-20 lg:block lg:h-full lg:p-0">
          <div className="lg:absolute lg:left-[4.5rem] lg:top-[4.6rem]">
            <Eyebrow line="after" light className="!tracking-[0.16em]">{why.eyebrow}</Eyebrow>
            <h2 className="mt-[1rem] text-[1.9rem] font-extrabold leading-[1.2] tracking-tight">
              {why.title.map((l) => <span key={l} className="block">{l}</span>)}
            </h2>
            <p className="mt-[1rem] max-w-[14.5rem] text-[0.8rem] font-medium leading-[1.2rem]">{why.text}</p>
          </div>
          <ul className="flex flex-wrap justify-center gap-6 lg:block">
            {why.items.map((item, i) => <Card key={item.icon} item={item} index={i} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}