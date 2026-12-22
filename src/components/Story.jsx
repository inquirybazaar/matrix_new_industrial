// Small line icons (24x24 viewBox, stroke = currentColor)
const shield = (
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </>
);
const house = (
  <>
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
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
const handshake = (
  <>
    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
    <path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
  </>
);

const features = [
  { icon: shield, title: "Premium Everyday Hygiene", text: "Soft, safe and reliable tissue products designed for modern Indian homes." },
  { icon: house, title: "Made for Every Home", text: "A complete range of tissue and hygiene essentials for everyday comfort." },
  { icon: sprout, title: "Growing with Innovation", text: "Continuously evolving our products and processes to meet modern hygiene needs." },
  { icon: handshake, title: "Trusted Across India", text: "Delivering quality and care that customers rely on every day." },
];

export default function Story({
  eyebrow = "Our Story",
  title = "Why Papyrus",
  paragraphs = [
    "Papyrus has been redefining everyday hygiene with products that combine comfort, quality, and care. From homes to businesses, we create solutions that make daily life cleaner, safer, and more convenient.",
    "With a commitment to innovation and sustainability, we continuously evolve our products and processes to deliver hygiene essentials that people trust while caring for the environment.",
  ],
  button = { label: "Learn more about us", href: "#about" },
  image = "/images/cat-toilet_bg.webp", 
}) {
  return (
    <section id="why-papyrus" className="bg-[#fcf7f3] py-[1rem] lg:py-[1rem]">
      <div className="mx-auto grid max-w-[72rem] items-center gap-[2rem] px-[1.25rem] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[3.5rem]">
        {/* IMAGE SLOT */}
        <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[#dfe9db]">
          <img src={image} alt="Papyrus tissue manufacturing" className="h-full w-full object-cover" />
        </div>

        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-coral">{eyebrow}</p>
          <h2 className="mt-[0.6rem] text-[2rem] font-bold leading-[1.1] tracking-tight text-forest lg:text-[2.6rem]">
            {title}
          </h2>

          <div className="mt-[1rem] space-y-[0.9rem]">
            {paragraphs.map((p) => (
              <p key={p} className="text-[0.9rem] font-medium leading-[1.6rem] text-[#4a5350]">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-[1.75rem] grid gap-x-[1.5rem] gap-y-[1.25rem] sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-[0.8rem]">
                <span className="grid h-[2.4rem] w-[2.4rem] shrink-0 place-items-center rounded-[0.7rem] bg-mint/25 text-forest">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[1.2rem] w-[1.2rem]"
                  >
                    {f.icon}
                  </svg>
                </span>
                <div>
                  <h3 className="text-[0.9rem] font-semibold leading-[1.2rem] text-ink">{f.title}</h3>
                  <p className="mt-[0.3rem] text-[0.75rem] font-medium leading-[1.3rem] text-[#4a5350]">{f.text}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href={button.href}
            className="mt-[2rem] inline-flex items-center rounded-full bg-forest px-[1.6rem] py-[0.9rem] text-[0.85rem] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2d5a3d]"
          >
            {button.label}
          </a>
        </div>
      </div>
    </section>
  );
}