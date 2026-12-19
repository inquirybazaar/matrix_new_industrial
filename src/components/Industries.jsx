import { categories, industries } from "@/data/home";

export default function Industries() {
  const nameOf = (id) => categories.find((c) => c.id === id).name;

  return (
    <section id="industries" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
        <h2 className="font-display text-4xl font-bold">Industries and the machines they use</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <li key={industry.name} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="font-display text-2xl font-semibold">{industry.name}</h3>
              <p className="mt-2 text-muted">{industry.text}</p>
              <ul aria-label="Typical machines" className="mt-4 flex flex-wrap gap-2">
                {industry.uses.map((id) => (
                  <li key={id} className="rounded-full bg-tint px-3 py-1 text-sm font-medium text-enamel">{nameOf(id)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
