import Link from "next/link";
import CTA from "@/components/CTA";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";
import { productRange } from "@/data/products";

export const metadata = {
  title: "Private Label Tissue Paper Manufacturer in India | Matrix Tissues",
  description:
    "Start your own tissue brand with Matrix Tissues. Get private label tissue manufacturing, customized packaging and branding solutions for face tissues.",
  keywords: ["Private Label Tissue Paper Manufacturer"],
};

const big = "!px-[1.4rem] !py-[0.8rem] !text-[0.85rem]";
const heading = "text-center text-[1.8rem] font-bold leading-[1.2] text-forest lg:text-[2.4rem]";

const steps = [
  { title: "Choose Your Products", text: "Select from our range of face tissues, paper napkins, kitchen towels, toilet rolls and other paper products.", image: "/images/cat-facialbg_.webp" },
  { title: "Customize Your Branding", text: "Share your brand identity, logo and packaging preferences to develop customized product packaging.", image: "/base_box-tissue_1.webp" },
  { title: "Manufacturing & Quality", text: "Your products are manufactured according to the finalized specifications and agreed quality requirements.", image: "/images/cat-kitchen_bg.webp" },
  { title: "Packaging & Dispatch", text: "Receive your customized tissue products ready for distribution under your own brand.", image: "/cta_1.webp" },
];

const benefits = [
  ["Customized Packaging", "Packaging designed around your brand identity."],
  ["Wide Product Range", "Multiple tissue and paper product categories."],
  ["Quality Manufacturing", "Focus on softness, absorbency and product performance."],
  ["Bulk Production", "Solutions for business and wholesale requirements."],
  ["Business Support", "Assistance throughout the product and branding process."],
];

const faqs = [
  ["What is private label tissue manufacturing?", "Private label tissue manufacturing allows businesses to sell tissue products under their own brand name using customized packaging and product specifications."],
  ["Does Matrix Tissues offer customized tissue packaging?", "Yes, businesses can enquire about customized packaging, logo placement and branding options for selected tissue products."],
  ["Which products are available for private labeling?", "Face tissues, paper napkins, kitchen towels, toilet rolls and selected paper products are available for private label enquiries."],
  ["Can startups launch their own tissue brand with Matrix Tissues?", "Yes, startups, retailers, distributors and established businesses can discuss private label opportunities based on product requirements and minimum order quantities."],
  ["How can I start my own tissue brand?", "Contact Matrix Tissues with your product selection, branding preferences and estimated order quantity to discuss your requirements."],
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

export default function Page() {
  return (
    <main className="flex-1 overflow-x-clip">
      <PageHero
        crumb="White Label Manufacturing"
        title="Your Brand. Our Manufacturing Expertise."
        text="Launch your own tissue brand with Matrix Tissues. We offer private label tissue manufacturing and customized packaging solutions to help businesses create products under their own brand identity."
        image="/contact_bg.webp"
      />

      <section className="px-[1.25rem] py-[2.5rem] text-center">
        <p className="mx-auto max-w-[40rem] text-[1.05rem] font-medium leading-[1.7rem] text-muted">
          From product selection to branded packaging, we support your journey towards building your own tissue brand.
        </p>
        <div className="mt-[1.5rem] flex flex-wrap justify-center gap-[0.8rem]">
          <CtaButton href="/contact#contact" className={big}>Start Your Brand</CtaButton>
          <CtaButton href="/contact#contact" className={`${big} !bg-forest !shadow-none hover:!bg-forest-deep`}>
            Get a Quote
          </CtaButton>
        </div>
      </section>

      <section className="bg-[#e3ecdf] py-[2.5rem] lg:py-[4rem]">
        <div className="mx-auto max-w-[52rem] px-[1.25rem]">
          <h2 className={heading}>Build Your Own Tissue Brand in 4 Simple Steps</h2>
          <ol className="mt-[2rem] divide-y divide-forest/15">
            {steps.map((step, i) => (
              <li key={step.title} className="flex items-center gap-[1rem] py-[1.25rem]">
                <img
                  src={step.image}
                  alt=""
                  loading="lazy"
                  className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-[1rem] bg-white object-cover lg:h-[6rem] lg:w-[6rem]"
                />
                <div>
                  <h3 className="text-[1.05rem] font-bold text-forest-deep">
                    {String(i + 1).padStart(2, "0")}. {step.title}
                  </h3>
                  <p className="mt-[0.3rem] text-[0.85rem] leading-[1.4rem] text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[72rem] px-[1.25rem] py-[2.5rem] lg:py-[4rem]">
        <h2 className={heading}>Your Private Label Manufacturing Partner</h2>
        <ul className="mt-[2rem] flex flex-wrap justify-center gap-[1rem]">
          {benefits.map(([title, text]) => (
            <li key={title} className="w-full rounded-[1.25rem] bg-white p-[1.25rem] shadow-sm sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
              <h3 className="text-[1.1rem] font-bold text-forest">{title}</h3>
              <p className="mt-[0.4rem] text-[0.85rem] leading-[1.4rem] text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[72rem] px-[1.25rem] pb-[3rem] text-center">
        <h2 className={heading}>Create Your Own Branded Product Range</h2>
        <p className="mt-[0.8rem] text-[0.9rem] text-muted">
          Explore tissue and paper products available for private label enquiries.
        </p>
        <ul className="mt-[2rem] grid grid-cols-2 gap-[1rem] lg:grid-cols-4">
          {productRange.map((p) => (
            <li key={p.id}>
              <Link href={`/products#${p.id}`} className="block overflow-hidden rounded-[1.25rem] bg-white shadow-sm transition hover:-translate-y-0.5">
                <img src={p.image} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
                <span className="block p-[0.8rem] text-[0.85rem] font-bold text-forest">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <CtaButton href="/products" className={`${big} mt-[1.5rem]`}>Products</CtaButton>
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