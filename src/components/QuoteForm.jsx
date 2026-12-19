"use client";

import { categories, company } from "@/data/home";

const field = "mt-1 w-full rounded border border-line bg-surface px-3 py-2.5 text-ink";

export default function QuoteForm() {
  // No backend yet: opens the visitor's email app with the request filled in.
  // Replace with a Server Action or API route when one is available.
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Quote request: ${data.get("category")}`;
    const body = `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\n\n${data.get("job")}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="quote" className="bg-tint">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.2fr] lg:py-24">
        <div>
          <h2 className="font-display text-4xl font-bold">Request a quote</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            Describe the job. The request opens in your email app, ready to send.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <label className="font-medium">
            Name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="font-medium">
            Phone
            <input name="phone" type="tel" required autoComplete="tel" className={field} />
          </label>
          <label className="font-medium sm:col-span-2">
            Machine type
            <select name="category" className={field}>
              {categories.map((c) => (
                <option key={c.id}>{c.name}</option>
              ))}
              <option>Something else</option>
            </select>
          </label>
          <label className="font-medium sm:col-span-2">
            What will it do?
            <textarea name="job" rows={4} required placeholder="Material, part size, output per shift" className={field} />
          </label>
          <button type="submit" className="justify-self-start rounded bg-signal px-6 py-3 font-semibold text-ink hover:brightness-95">
            Write quote email
          </button>
        </form>
      </div>
    </section>
  );
}
