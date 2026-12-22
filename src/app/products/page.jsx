import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";

export const metadata = {
  title: "Products | Matrix Tissues",
  description: "Papyrus facial tissues, napkins, toilet rolls, kitchen towels, aluminium foil, cling film and butter paper.",
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <PageHero
          crumb="Products"
          eyebrow="Our Range"
          title="Tissue and hygiene essentials by Papyrus"
          text="Explore our products for homes, offices, hotels, restaurants and industry. Send an enquiry for pricing and bulk supply."
          image="/images/cat-kitchen_bg.webp"
        />
        <ProductGrid />
        <CTA
          primary={{ label: "Request a Quote", href: "/contact#contact" }}
          secondary={{ label: "About Us", href: "/about" }}
        />
      </main>
      <Footer />
    </>
  );
}
