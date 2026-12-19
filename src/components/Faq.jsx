import { faqs } from "@/data/home";

export default function Faq() {
  return (
    <section id="faq" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
        <h2 className="font-display text-4xl font-bold">Common questions</h2>
        <div className="mt-8 border-t border-line">
          {faqs.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="text-2xl text-enamel transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
