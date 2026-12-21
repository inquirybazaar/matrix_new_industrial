// Small line icons (24x24 viewBox, stroke = currentColor)
const leaf = (
  <>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </>
);
const factory = (
  <>
    <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M17 18h1M12 18h1M7 18h1" />
  </>
);
const droplet = (
  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
);
const recycle = (
  <>
    <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
    <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
    <path d="m14 16-3 3 3 3" />
    <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
    <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
    <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
  </>
);
const sprout = (
  <>
    <path d="M7 20h10" />
    <path d="M10 20c5.5-2.5.8-6.4 3-10" />
    <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
    <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
  </>
);
const globe = (
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
  </>
);

function Icon({ children, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

const highlights = [
  { icon: leaf, color: "text-[#4f9a5f]", word: "Eco", text: "Sustainable materials and environmentally conscious choices." },
  { icon: factory, color: "text-[#6b7f8e]", word: "100%", text: "Quality-focused manufacturing for consistent performance." },
  { icon: droplet, color: "text-[#4a9fd4]", word: "Safe", text: "Hygiene products designed with care for everyday comfort." },
  { icon: recycle, color: "text-[#2f9e6e]", word: "Green", text: "Continuous efforts toward reducing waste and promoting sustainability." },
];

const pillars = [
  {
    icon: sprout,
    color: "text-[#4f9a5f]",
    title: "Responsible Sourcing",
    text: "We explore sustainable materials and eco-conscious alternatives that are better for people and the planet.",
  },
  {
    icon: recycle,
    color: "text-[#2f9e6e]",
    title: "Reducing Waste",
    text: "From thoughtful manufacturing to smarter packaging, we work to minimize our environmental impact.",
  },
  {
    icon: globe,
    color: "text-[#4a9fd4]",
    title: "Building a Greener Tomorrow",
    text: "We make everyday hygiene more sustainable by balancing quality, innovation, and responsibility.",
  },
];

export default function Commitment({
  eyebrow = "Our Commitment",
  title = "Creating a cleaner tomorrow with sustainable hygiene",
  text = "At Papyrus, we are committed to delivering hygiene products that care for both people and the planet. From eco-friendly alternatives to responsibly manufactured essentials, we strive to make sustainability a part of everyday life.",
}) {
  return (
    <section id="commitment" className="relative overflow-hidden bg-[#e6f2e3] py-[2.75rem] lg:py-[4rem]">
      <div className="relative mx-auto max-w-[72rem] px-[1.25rem]">
        {/* Heading */}
        <div className="mx-auto max-w-[40rem] text-center">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-coral">{eyebrow}</p>
          <h2 className="mt-[0.6rem] text-[1.75rem] font-bold leading-[1.15] tracking-tight text-forest lg:text-[2.3rem]">
            {title}
          </h2>
          <p className="mt-[0.85rem] text-[0.9rem] font-medium leading-[1.5rem] text-[#3f5a49]">{text}</p>
        </div>

        {/* Highlights */}
        <div className="mt-[2rem] grid gap-[1rem] sm:grid-cols-2 lg:mt-[2.75rem] lg:grid-cols-4">
          {highlights.map((h) => (
            <div
              key={h.word}
              className="flex flex-col items-center rounded-[1.25rem] border border-forest/15 bg-white/55 px-[1.25rem] py-[1.4rem] text-center backdrop-blur-sm"
            >
              <Icon className={`h-[2.1rem] w-[2.1rem] ${h.color}`}>{h.icon}</Icon>
              <p className="mt-[0.7rem] text-[1.9rem] font-bold leading-none text-forest">
                {h.word === "100%" ? (
                  <>
                    100<span className="text-coral">%</span>
                  </>
                ) : (
                  h.word
                )}
              </p>
              <p className="mt-[0.55rem] max-w-[15rem] text-[0.82rem] font-medium leading-[1.25rem] text-[#3f5a49]">{h.text}</p>
            </div>
          ))}
        </div>

        {/* Pillars */}
        <div className="mt-[1.25rem] grid gap-[1rem] md:grid-cols-3 lg:mt-[1.75rem]">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="flex items-start gap-[0.85rem] rounded-[1.25rem] border border-forest/15 bg-white/55 p-[1.1rem] backdrop-blur-sm"
            >
              <span className="grid h-[2.5rem] w-[2.5rem] shrink-0 place-items-center rounded-[0.75rem] bg-white shadow-[0_0.4rem_0.8rem_-0.5rem_rgb(60_80_60/0.5)]">
                <Icon className={`h-[1.25rem] w-[1.25rem] ${p.color}`}>{p.icon}</Icon>
              </span>
              <div>
                <h3 className="text-[0.95rem] font-bold leading-[1.25rem] text-forest">{p.title}</h3>
                <p className="mt-[0.35rem] text-[0.8rem] font-medium leading-[1.3rem] text-[#3f5a49]">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}