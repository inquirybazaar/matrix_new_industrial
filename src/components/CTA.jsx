"use client";

import Icon from "@/components/Icon";

export default function CTA({
  eyebrow = "Ready to order?",
  title = ["Premium tissue,", "delivered to your door."],
  text = "Get wholesale pricing and a free sample pack for your business. Our team replies within one working day.",
  primary = { label: "Request a Quote", href: "#contact" },
  secondary = { label: "Browse Products", href: "#featured" },
  points = ["Free samples", "Bulk pricing", "Fast delivery"],
  images = ["/images/cta/cta-1.jpg", "/images/cta/cta-2.jpg"], // your two illustration images
}) {
  return (
    <section id="cta" className=" py-[2.5rem] lg:py-[3rem]">
      <div className="relative mx-auto max-w-full overflow-hidden bg-forest py-[2.5rem] text-white shadow-[0_1rem_2rem_-1rem_rgb(60_80_60/0.5)] lg:px-[4rem] lg:py-[1.5rem]">
        {/* Image card 1 (top right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[3rem] -top-[2rem] h-[16rem] w-[9rem] -skew-x-[10deg] overflow-hidden rounded-[1.8rem] bg-[linear-gradient(160deg,#fde0d8,#f7c3b6)] opacity-90 lg:right-[4rem] lg:h-[20rem] lg:w-[11rem]"
        >
          <img
            src={images[0]}
            alt=""
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="h-full w-full skew-x-[10deg] scale-125 object-cover"
          />
        </div>

        {/* Image card 2 (bottom right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[4rem] right-[4rem] h-[14rem] w-[8rem] -skew-x-[10deg] overflow-hidden rounded-[1.8rem] bg-[linear-gradient(160deg,#dcead7,#b9d3b3)] opacity-80 lg:right-[13rem] lg:h-[17rem] lg:w-[9rem]"
        >
          <img
            src={images[1]}
            alt=""
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="h-full w-full skew-x-[10deg] scale-125 object-cover"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[4rem] -top-[4rem] h-[10rem] w-[14rem] rounded-full bg-mint/20 blur-2xl"
        />

        <div className="relative max-w-[32rem]">
          <p className="flex items-center gap-[0.55rem] text-[0.6rem] font-bold uppercase tracking-[0.18em]">
            <span aria-hidden="true" className="h-px w-[1.4rem] bg-coral" />
            {eyebrow}
          </p>

          <h2 className="mt-[0.7rem] text-[1.8rem] font-extrabold leading-[1.08] tracking-tight lg:text-[2.4rem]">
            {title[0]}
            <br />
            <span className="text-coral">{title[1]}</span>
          </h2>

          <p className="mt-[0.9rem] max-w-[26rem] text-[0.8rem] font-medium leading-[1.3rem] text-white/80">
            {text}
          </p>

          <div className="mt-[1.5rem] flex flex-wrap items-center gap-[0.8rem]">
            <a
              href={primary.href}
              className="group inline-flex items-center gap-[0.6rem] rounded-full bg-coral py-[0.35rem] pl-[1.3rem] pr-[0.35rem] text-[0.8rem] font-bold text-ink shadow-[0_0.4rem_0.8rem_-0.3rem_rgb(0_0_0/0.4)] transition hover:-translate-y-0.5"
            >
              {primary.label}
              <span className="grid h-[2rem] w-[2rem] place-items-center rounded-full bg-white transition-transform group-hover:translate-x-0.5">
                <Icon name="arrowRight" className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.2} />
              </span>
            </a>

            <a
              href={secondary.href}
              className="inline-flex items-center rounded-full border border-white/40 px-[1.3rem] py-[0.8rem] text-[0.8rem] font-bold text-white transition hover:border-white hover:bg-white/10"
            >
              {secondary.label}
            </a>
          </div>

          {points.length > 0 && (
            <ul className="mt-[1.4rem] flex flex-wrap gap-x-[1.2rem] gap-y-[0.4rem] text-[0.7rem] font-semibold text-white/80">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-[0.4rem]">
                  <span aria-hidden="true" className="h-[0.4rem] w-[0.4rem] rounded-full bg-mint" />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}