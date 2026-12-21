// One icon per step, in the same order as the steps below.
const icons = [
  // 1. Share your needs (chat message)
  <>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <path d="M7 8h10M7 12h6" />
  </>,
  // 2. Get a custom quote (price receipt)
  <>
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
    <path d="M8 8h8M8 12h8M8 16h4" />
  </>,
  // 3. Approve a sample (box with check)
  <>
    <path d="m16 16 2 2 4-4" />
    <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" />
    <path d="m7.5 4.27 9 5.15M3.3 7 12 12l8.7-5M12 22V12" />
  </>,
  // 4. Production & delivery (truck)
  <>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </>,
];

export default function HowWeWork({
  eyebrow = "How we work",
  title = ["From inquiry to delivery,", "made simple."],
  text = "A clear four-step process so you always know what happens next, from your first message to the pallet arriving at your door.",
  steps = [
    {
      title: "Share your needs",
      text: "Tell us your product, quantity and delivery location through the contact form or a quick call.",
    },
    {
      title: "Get a custom quote",
      text: "Our team replies within one working day with wholesale pricing built around your volume.",
    },
    {
      title: "Approve a sample",
      text: "Test a free sample pack for softness, strength and absorbency before you commit.",
    },
    {
      title: "Production & delivery",
      text: "We manufacture, pack and ship on schedule, with regular repeat orders made easy.",
    },
  ],
}) {
  return (
    <section id="how-we-work" className="bg-[#fcf7f3] py-[3rem] lg:py-[4.5rem]">
      <div className="mx-auto max-w-[72rem] px-[1.25rem]">
        {/* Heading */}
        <div className="max-w-[34rem]">
          <p className="flex items-center gap-[0.6rem] text-[0.7rem] font-bold uppercase tracking-[0.18em] text-forest">
            <span className="text-coral">03 /</span> {eyebrow}
            <span aria-hidden="true" className="h-px w-[3rem] bg-forest" />
          </p>

          <h2 className="mt-[0.9rem] text-[2rem] font-bold leading-[1.1] tracking-tight text-forest lg:text-[2.8rem]">
            {title[0]}
            <br />
            <span className="italic text-coral">{title[1]}</span>
          </h2>

          <p className="mt-[1rem] text-[0.9rem] font-medium leading-[1.5rem] text-[#34393a]">{text}</p>
        </div>

        {/* Steps */}
        <ol className="relative mt-[2.5rem] grid gap-[1.25rem] sm:grid-cols-2 lg:mt-[3.5rem] lg:grid-cols-4">
          {/* connecting line (desktop) */}
          <span
            aria-hidden="true"
            className="absolute left-[2rem] right-[2rem] top-[2.4rem] hidden h-px bg-forest/25 lg:block"
          />

          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-[1.5rem] bg-white px-[1.5rem] pb-[1.75rem] pt-[1.5rem] shadow-[0_0.8rem_1.6rem_-1.2rem_rgb(60_80_60/0.45)]"
            >
              <div className="flex items-center justify-between">
                <span className="relative grid h-[3.2rem] w-[3.2rem] place-items-center rounded-full bg-forest text-[1rem] font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="grid h-[3.2rem] w-[3.2rem] place-items-center rounded-full bg-mint/25 text-forest">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[1.5rem] w-[1.5rem]"
                  >
                    {icons[i]}
                  </svg>
                </span>
              </div>

              <h3 className="mt-[1.2rem] text-[1.15rem] font-bold leading-[1.3rem] text-forest">{step.title}</h3>
              <p className="mt-[0.6rem] text-[0.85rem] font-medium leading-[1.35rem] text-[#34393a]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}