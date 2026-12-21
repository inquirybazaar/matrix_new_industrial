import CtaButton from "@/components/CtaButton";
import Eyebrow from "@/components/Eyebrow";
import Icon from "@/components/Icon";
import { about } from "@/data/home";

const pill = {
  pink: "bg-[linear-gradient(90deg,#fde0dc,#fdf1ef)]",
  green: "bg-[linear-gradient(90deg,#e3eedf,#f4f8f2)]",
};

export default function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-full px-5 py-12 lg:py-[3rem]">
      <div className="flex flex-col gap-10 lg:min-h-[15rem] lg:flex-row lg:items-center lg:gap-0">
        {/* Image with decorative slabs */}
        <div className="relative mx-auto h-[14.5rem] w-[29rem] max-w-full shrink-0 lg:mx-0 lg:ml-[2.5rem]">
          <span aria-hidden="true" className="absolute left-[0.4rem] top-[2.8rem] h-[8rem] w-[3.8rem] -skew-x-[14deg] rounded-[1rem] bg-[linear-gradient(180deg,#c6dcc1,#dbe9d6)]" />
          <span aria-hidden="true" className="absolute left-[1.5rem] top-[1.9rem] h-[11.8rem] w-[5.2rem] -skew-x-[14deg] rounded-[1.2rem] bg-[linear-gradient(180deg,#f9a9a2,#fbcbc4)]" />
          <div className="absolute left-[5.6rem] top-[0.4rem] h-[13.7rem] w-[21.3rem] -skew-x-[14deg] overflow-hidden rounded-[1.4rem] border-[0.18rem] border-white shadow-[0_0.8rem_1.4rem_-0.5rem_rgb(0_0_0/0.35)]">
            {/* IMAGE SLOT */}
            <img
              src={about.image}
              alt="Tissue paper manufacturing at Matrix Tissues"
              className="h-full w-full skew-x-[14deg] scale-[1.3] object-cover"
            />
          </div>
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1 lg:ml-[2.2rem] lg:max-w-[48rem] lg:pr-[2rem]">
          <Eyebrow line="after" className="!tracking-[0.14em] ml-[0.2rem]">{about.eyebrow}</Eyebrow>
          <h2 className="mt-[0.8rem] text-[1.5rem] font-extrabold leading-[1.8rem] tracking-tight">
            {about.title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
          <p className="mt-[0.9rem] text-[0.7rem] font-medium leading-[1.1rem] text-muted">{about.text}</p>
          <CtaButton href={about.cta.href} className="mt-[1.3rem] !text-[0.7rem]">{about.cta.label}</CtaButton>
        </div>

        {/* Stats */}
        <ul className="shrink-0 space-y-[0.9rem] border-coral/50 lg:ml-[1.2rem] lg:border-l lg:pl-[1rem]">
          {about.stats.map((s) => (
            <li key={s.label} className={`flex h-[3.2rem] w-full items-center gap-[0.8rem] rounded-full px-[1rem] lg:w-[11rem] ${pill[s.tone]}`}>
              <Icon name={s.icon} className="h-[1.8rem] w-[1.8rem] shrink-0 text-coral" strokeWidth={1.4} />
              <span className="leading-none">
                <span className="block text-[1.1rem] font-extrabold">{s.value}</span>
                <span className="mt-[0.2rem] block text-[0.62rem] font-medium">{s.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}