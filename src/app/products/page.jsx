import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";

export const metadata = {
  title: "Products | Matrix Tissues",
  description: "Papyrus facial tissues, napkins, toilet rolls, kitchen towels, aluminium foil, cling film and butter paper.",
};

export default function ProductsPage() {
  return (
    <>
      <main className="flex-1 overflow-x-clip">
        <PageHero
          crumb="Products"
          eyebrow="Our Range"
          title="Tissue and hygiene essentials by Papyrus"
          text="Explore our products for homes, offices, hotels, restaurants and industry. Send an enquiry for pricing and bulk supply."
          image="/industries/1_.webp"
        />
        <ProductGrid />
        <CTA
          primary={{ label: "Request a Quote", href: "/contact#contact" }}
          secondary={{ label: "About Us", href: "/about" }}
        />
      </main>
    </>
  );
}
