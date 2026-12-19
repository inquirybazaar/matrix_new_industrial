import { company, navLinks } from "@/data/home";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">{company.name}</p>
          <p className="mt-2 text-muted">Industrial machines and equipment</p>
        </div>
        <ul className="space-y-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:underline">{link.label}</a>
            </li>
          ))}
        </ul>
        <address className="space-y-2 not-italic">
          <p><a href={`mailto:${company.email}`} className="hover:underline">{company.email}</a></p>
          <p><a href={`tel:${company.phone.replaceAll(" ", "")}`} className="hover:underline">{company.phone}</a></p>
          <p className="text-muted">{company.address}</p>
        </address>
      </div>
    </footer>
  );
}
