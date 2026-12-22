import CTA from "@/components/CTA";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Bulk Tissue Paper Orders & Export Supplier | Matrix Tissues",
  description:
    "Matrix Tissues offers bulk tissue paper supply and export solutions for face tissues, paper napkins, kitchen towels and toilet rolls. Enquire for wholesale pricing and custom branding.",
  keywords: [
    "Bulk Tissue Paper Supplier",
    "Tissue Paper Exporter India",
    "Wholesale Tissue Supplier",
    "Bulk Paper Napkins",
    "Face Tissue Manufacturer",
    "Private Label Tissue Products",
  ],
};

const faqs = [
  ["Does Matrix Tissues accept bulk orders?", "Yes, Matrix Tissues accepts bulk orders for face tissues, paper napkins, kitchen towels, toilet rolls and other paper products."],
  ["Does Matrix Tissues export tissue products internationally?", "For international sourcing requirements, importers and distributors can contact our team to discuss product availability and export arrangements."],
  ["What is the minimum order quantity for bulk purchases?", "The minimum order quantity starts from 1 carton, subject to product availability and order specifications."],
  ["Does Matrix Tissues offer private label and customized packaging?", "Yes, customized packaging and private label solutions can be discussed for eligible bulk and export orders."],
  ["How can I get a bulk order or export quotation?", "Share your product requirements, estimated quantity and destination details through our enquiry form. Our team will assist you with the quotation."],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function BulkOrderExportPage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageHero
        crumb="Bulk Order & Export"
        title="Your Trusted Partner for Bulk Tissue Supply & Exports"
        text="From bulk wholesale orders to international business requirements, Matrix Tissues delivers quality-driven tissue and paper products for businesses across markets."
        image="/ab_hero.webp"
      />

      <section className="px-[1.25rem] py-[2.5rem] text-center lg:py-[4rem]">
        <p className="mx-auto max-w-[40rem] text-[1.05rem] font-medium leading-[1.7rem] text-muted">
          With a wide product range and customized branding solutions, we help businesses meet their tissue product
          requirements.
        </p>
        <div className="mt-[1.5rem] flex flex-wrap justify-center gap-[0.8rem]">
          <CtaButton href="/contact#contact" className="!px-[1.4rem] !py-[0.8rem] !text-[0.85rem]">
            Get Bulk Quote
          </CtaButton>
          <CtaButton
            href="/contact#contact"
            className="!bg-forest !px-[1.4rem] !py-[0.8rem] !text-[0.85rem] !shadow-none hover:!bg-forest-deep"
          >
            Export Enquiry
          </CtaButton>
        </div>
      </section>

      <section id="faq" className="bg-[#fcf7f3] py-[2.5rem] lg:py-[4rem]">
        <div className="mx-auto max-w-[52rem] px-[1.25rem]">
          <h2 className="text-center text-[1.8rem] font-bold leading-[1.2] text-forest lg:text-[2.4rem]">
            Frequently Asked Questions
          </h2>
          <div className="mt-[2rem] space-y-[0.7rem]">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group rounded-[1rem] bg-white px-[1.25rem] py-[1rem] shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-[1rem] text-[0.95rem] font-bold [&::-webkit-details-marker]:hidden">
                  <h3 className="font-sans">{q}</h3>
                  <span aria-hidden="true" className="text-[1.4rem] leading-none text-coral transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-[0.7rem] text-[0.9rem] leading-[1.5rem] text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CTA
        primary={{ label: "Request a Quote", href: "/contact#contact" }}
        secondary={{ label: "Browse Products", href: "/products" }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}