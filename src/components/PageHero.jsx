import Link from "next/link";

export default function PageHero({ eyebrow, title, text, image, crumb }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#e3ecdf]">
      <img
        src={image}
        alt="banner"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#e3ecdf]/85 lg:bg-transparent lg:bg-[linear-gradient(90deg,#e3ecdf_0%,rgb(227_236_223/0.92)_35%,rgb(227_236_223/0.4)_55%,transparent_75%)]"
      />
      <div className="mx-auto flex min-h-[20rem] max-w-[90%] items-center px-[1.25rem] py-[2.5rem] lg:min-h-[26rem] lg:py-[3rem]">
        <div className="max-w-[32rem]">
          {/* <nav aria-label="Breadcrumb" className="text-[0.7rem] font-semibold text-muted">
            <Link href="/" className="text-black/30 hover:text-forest">Home</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-brand ml-1">{crumb}</span>
          </nav> */}
          <p className="mt-[1.2rem] text-[0.7rem] font-bold uppercase tracking-[0.18em] text-coral-dark">{eyebrow}</p>
          <h1 className="mt-[0.6rem] text-[2.1rem] font-bold leading-[1.12] tracking-tight text-forest-deep lg:text-[2.8rem]">
            {title}
          </h1>
          <p className="mt-[1rem] max-w-[28rem] text-[0.85rem] font-medium leading-[1.45rem] text-muted">{text}</p>
        </div>
      </div>
    </section>
  );
}