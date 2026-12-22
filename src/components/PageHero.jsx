import Link from "next/link";

export default function PageHero({ eyebrow, title, text, image, crumb }) {
  return (
    <section className="relative overflow-hidden bg-[#e3ecdf]">
      <div className="mx-auto grid max-w-[72rem] items-center gap-[2rem] px-[1.25rem] py-[2.5rem] lg:grid-cols-[1fr_1fr] lg:py-[3rem]">
        <div>
          <nav aria-label="Breadcrumb" className="text-[0.7rem] font-semibold text-muted">
            <Link href="/" className="hover:text-forest">Home</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-forest">{crumb}</span>
          </nav>
          <p className="mt-[1.2rem] text-[0.7rem] font-bold uppercase tracking-[0.18em] text-coral-dark">{eyebrow}</p>
          <h1 className="mt-[0.6rem] text-[2.1rem] font-bold leading-[1.12] tracking-tight text-forest-deep lg:text-[2.8rem]">
            {title}
          </h1>
          <p className="mt-[1rem] max-w-[28rem] text-[0.85rem] font-medium leading-[1.45rem] text-muted">{text}</p>
        </div>
        <div className="aspect-[16/10] w-full overflow-hidden rounded-bl-[1rem] rounded-br-[3rem] rounded-tl-[3rem] rounded-tr-[1rem] border-4 border-white shadow-[0_1rem_2rem_-1rem_rgb(60_80_60/0.45)]">
          <img src={image} alt="" className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
