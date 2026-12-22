
import CtaButton from "@/components/CtaButton";
import Eyebrow from "@/components/Eyebrow";
import Icon from "@/components/Icon";
import { about } from "@/data/home";

const pill = {
  pink: "bg-[linear-gradient(90deg,#fde0dc,#fdf1ef)]",
  green: "bg-[linear-gradient(90deg,#e3eedf,#f4f8f2)]",
};

export default function About({ cta = about.cta }) {
  return (
    <section
      id="about"
      className="relative isolate mx-auto w-full max-w-full overflow-hidden px-5 py-14 lg:py-[4rem]"
    >
      {/* FULL SECTION BACKGROUND */}
      {/* <img
        src="/ab_bg_ani.gif"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      /> */}

      {/* OPTIONAL LIGHT OVERLAY FOR CONTENT READABILITY */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-white/15"
      />

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-col gap-10">

        {/* MAIN CONTENT: IMAGE + TEXT */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-[3rem]">

          {/* IMAGE WITH DECORATIVE SLABS */}
          <div className="relative mx-auto h-[18rem] w-full max-w-[38rem] shrink-0 lg:mx-0 lg:ml-[2rem] lg:h-[22rem] lg:w-[42rem]">

            <span
              aria-hidden="true"
              className="absolute left-[0.4rem] top-[4rem] h-[10rem] w-[4.5rem] -skew-x-[14deg] rounded-[1rem] bg-[linear-gradient(180deg,#c6dcc1,#dbe9d6)]"
            />

            <span
              aria-hidden="true"
              className="absolute left-[1.5rem] top-[2.5rem] h-[14rem] w-[6rem] -skew-x-[14deg] rounded-[1.2rem] bg-[linear-gradient(180deg,#f9a9a2,#fbcbc4)]"
            />

            <div className="absolute left-[5rem] right-0 top-[0.5rem] h-[16rem] -skew-x-[14deg] overflow-hidden rounded-[1.4rem] border-[0.18rem] border-white shadow-[0_0.8rem_1.4rem_-0.5rem_rgb(0_0_0/0.35)] lg:left-[7rem] lg:h-[20rem]">

              <img
                src={about.image}
                alt="Tissue paper manufacturing at Matrix Tissues"
                className="h-full w-full skew-x-[14deg] scale-[1.3] object-cover"
              />

            </div>
          </div>

          {/* TEXT CONTENT */}
          <div className="min-w-0 flex-1 lg:pr-[2rem]">

            <Eyebrow
              line="after"
              className="!tracking-[0.14em] ml-[0.2rem]"
            >
              {about.eyebrow}
            </Eyebrow>

            <h2 className="mt-[0.8rem] text-[1.2rem] font-bold leading-[2.2rem] tracking-tight lg:text-[1.8rem] lg:leading-[2.7rem]">
              {about.title.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>

            <p className="mt-[1rem] text-[0.8rem] font-medium leading-[1.5rem] text-muted">
              {about.text}
            </p>

            <CtaButton
              href={cta.href}
              className="mt-[1.5rem] !text-[0.75rem]"
            >
              {cta.label}
            </CtaButton>

          </div>
        </div>

        {/* STATS */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:px-[2rem]">

          {about.stats.map((s) => (
            <li
              key={s.label}
              className={`flex min-h-[5rem] items-center gap-[1rem] rounded-[1.2rem] px-[1.3rem] py-[0.9rem] ${pill[s.tone]}`}
            >

              <Icon
                name={s.icon}
                className="h-[2.2rem] w-[2.2rem] shrink-0 text-coral"
                strokeWidth={1.4}
              />

              <span className="leading-none">

                <span className="block text-[1.4rem] font-extrabold">
                  {s.value}
                </span>

                <span className="mt-[0.35rem] block text-[0.7rem] font-medium">
                  {s.label}
                </span>

              </span>

            </li>
          ))}

        </ul>

      </div>
    </section>
  );
}
