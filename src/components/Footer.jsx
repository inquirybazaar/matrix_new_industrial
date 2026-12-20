import Icon from "@/components/Icon";
import { company, connect } from "@/data/home";

function Contact({ icon, href, children }) {
  return (
    <a href={href} className="flex items-center gap-[0.55rem] text-[0.6rem] font-semibold text-white hover:underline">
      <span className="grid h-[1.65rem] w-[1.65rem] shrink-0 place-items-center rounded-full bg-white text-forest">
        <Icon name={icon} className="h-[0.85rem] w-[0.85rem]" strokeWidth={2} />
      </span>
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="mt-auto pt-[0.55rem]">
      <div className="mx-auto w-full max-w-[64rem] lg:pl-[1.75rem]">
        <div className="relative overflow-hidden rounded-t-[2.6rem] bg-[linear-gradient(90deg,#2b5f45,#235238_55%,#1f4d36)] px-6 py-6 text-white lg:flex lg:h-[5.1rem] lg:items-center lg:rounded-tr-[2.4rem] lg:py-0 lg:pl-[3.3rem] lg:pr-[4.5rem]">
          <svg viewBox="0 0 400 80" className="pointer-events-none absolute bottom-0 left-0 h-full w-[25rem]" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 30C60 20 110 50 170 80H0Z" fill="#fff" opacity="0.08" />
          </svg>
          <div className="relative lg:w-[16.4rem] lg:shrink-0">
            <h2 className="text-[1.25rem] font-extrabold leading-[1.3rem] tracking-tight">{connect.title}</h2>
            <p className="mt-[0.2rem] max-w-[14.5rem] text-[0.53rem] font-medium leading-[0.7rem] text-white/90">{connect.text}</p>
          </div>
          <span aria-hidden="true" className="relative mx-[1.7rem] hidden h-[2.4rem] w-px bg-white/50 lg:block" />
          <div className="relative mt-5 flex flex-col gap-4 lg:mt-0 lg:flex-row lg:items-center lg:gap-[2rem]">
            <Contact icon="phone" href={`tel:${company.phone.replaceAll(" ", "")}`}>{company.phone}</Contact>
            <Contact icon="mail" href={`mailto:${company.email}`}>{company.email}</Contact>
            <Contact icon="pin" href="#contact"><span>{company.address}</span></Contact>
          </div>
          <a
            href={connect.cta.href}
            className="relative mt-5 inline-flex items-center justify-center gap-[0.4rem] rounded-full bg-coral px-[1.2rem] py-[0.65rem] text-[0.65rem] font-semibold shadow-[0_0.4rem_0.8rem_-0.3rem_rgb(0_0_0/0.4)] hover:bg-coral-dark lg:ml-auto lg:mt-0 lg:w-[7.2rem]"
          >
            {connect.cta.label}
            <Icon name="arrowRight" className="h-[0.75rem] w-[0.75rem]" strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </footer>
  );
}
