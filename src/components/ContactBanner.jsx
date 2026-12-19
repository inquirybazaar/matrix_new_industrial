import { company } from "@/data/home";

export default function ContactBanner() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="flex flex-col items-start justify-between gap-6 rounded-lg border-2 border-signal bg-[#fff7de] p-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold">Not sure which machine fits?</h2>
          <p className="mt-2 text-muted">Call us with the part and the output you need.</p>
        </div>
        <a href={`tel:${company.phone.replaceAll(" ", "")}`} className="rounded bg-ink px-6 py-3 font-semibold text-white hover:bg-enamel">
          Call {company.phone}
        </a>
      </div>
    </section>
  );
}
