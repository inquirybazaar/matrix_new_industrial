import CTA from "@/components/CTA";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Wholesale Tissue Paper Supplier in India | Matrix Tissues",
  description:
    "Buy premium face tissues, paper napkins, toilet rolls and kitchen towels in bulk from Matrix Tissues. Get customised tissue solutions for businesses.",
  keywords: ["Wholesale Tissue Paper Supplier in India"],
};

const highlights = [
  "Direct Manufacturer & Wholesale Supply",
  "Wide Range of Tissue & Hygiene Products",
  "Customized Branding & Packaging Solutions",
  "Competitive Bulk Order Pricing",
];

const faqs = [
  ["Does Matrix Tissues offer wholesale tissue paper orders?", "Yes. Matrix Tissues caters to wholesale and bulk requirements for businesses, distributors, retailers and institutional buyers across India."],
  ["Which tissue products are available for bulk purchasing?", "Our product range includes face tissues, paper napkins, kitchen towels, toilet rolls and other paper-based packaging essentials such as butter paper, cling film and aluminium foil."],
  ["Can I purchase tissue products directly from the manufacturer?", "Yes. Businesses can contact Matrix Tissues directly for product information, bulk order requirements and wholesale quotations."],
  ["Does Matrix Tissues offer customized tissue products?", "Yes. Customization and private label options are available for selected products, subject to order quantity, product specifications and packaging requirements."],
  ["Who can purchase tissue products in bulk?", "Hotels, restaurants, cafés, hospitals, corporate offices, supermarkets, wholesalers, distributors and other commercial establishments can enquire about bulk orders."],
  ["Does Matrix Tissues supply products across India?", "Matrix Tissues serves multiple markets across India. Contact our team to confirm delivery availability and logistics for your location."],
  ["How can I get wholesale prices for tissue products?", "You can submit a wholesale enquiry through our website, mention your preferred products and required quantities, and our team will assist you with a quotation."],
  ["Can I order multiple tissue product categories together?", "Yes. You can enquire about multiple product categories in a single wholesale enquiry, making business procurement more convenient."],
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

export default function B2BWholesalePage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageHero
        crumb="B2B Wholesale"
        title="Your Trusted Partner for Premium Tissue Products in Bulk"
        text={
          <>
            Looking for a reliable <strong>Tissue Paper Manufacturer and Wholesale Supplier in India?</strong>
          </>
        }
        image="/contact_bg.webp"
      />

      <section className="py-[2.5rem] lg:py-[4rem]">
        <div className="mx-auto grid max-w-[72rem] gap-[2rem] px-[1.25rem] lg:grid-cols-[1.2fr_1fr] lg:gap-[4rem]">
          <div className="space-y-[1rem] text-[0.95rem] font-medium leading-[1.6rem] text-muted">
            <p>
              Matrix Tissues offers a comprehensive range of premium-quality face tissues, paper napkins, kitchen
              towels, toilet rolls and essential food packaging products for businesses of every scale.
            </p>
            <p>
              Whether you are a distributor, retailer, hotel, restaurant or corporate buyer, we provide quality-driven
              products, flexible bulk ordering and customized solutions to meet your business requirements.
            </p>
            <CtaButton href="/contact#contact" className="!px-[1.4rem] !py-[0.8rem] !text-[0.85rem]">
              Get a Bulk Quote
            </CtaButton>
          </div>

          <div className="rounded-[1.5rem] bg-[#e3ecdf] p-[1.5rem]">
            <h2 className="text-[1.4rem] font-bold text-forest-deep">Key Highlights</h2>
            <ul className="mt-[1rem] space-y-[0.8rem] text-[0.9rem] font-semibold text-forest-deep">
              {highlights.map((item) => (
                <li key={item} className="flex gap-[0.7rem]">
                  <span aria-hidden="true" className="mt-[0.45rem] h-[0.45rem] w-[0.45rem] shrink-0 rounded-full bg-coral" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#fcf7f3] py-[2.5rem] lg:py-[4rem]">
        <div className="mx-auto max-w-[52rem] px-[1.25rem]">
          <h2 className="text-center text-[1.8rem] font-bold leading-[1.2] text-forest lg:text-[2.4rem]">
            Frequently Asked Questions About Wholesale Tissue Products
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
<CTA/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}