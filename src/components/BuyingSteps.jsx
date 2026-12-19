import { buyingSteps } from "@/data/home";

export default function BuyingSteps() {
  return (
    <section id="buying" className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
      <h2 className="font-display text-4xl font-bold">How buying works</h2>
      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {buyingSteps.map((step, i) => (
          <li key={step.title} className="border-t-4 border-enamel pt-4">
            <span className="font-display text-3xl font-bold text-muted">{i + 1}</span>
            <h3 className="mt-2 font-display text-2xl font-semibold">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
