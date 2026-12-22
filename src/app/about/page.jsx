import About from "@/components/About";
import Commitment from "@/components/Commitment";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Story from "@/components/Story";
import WhyChoose from "@/components/WhyChoose";

export const metadata = {
  title: "About Us | Matrix Tissues",
  description: "Learn about Matrix Tissues, the makers of Papyrus tissue and hygiene products.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <PageHero
          crumb="About Us"
          eyebrow="Who We Are"
          title="Everyday hygiene, made with care"
          text="Matrix Tissues makes Papyrus tissue and hygiene products for homes, businesses and industries across India."
          image="/industries/4_.webp"
        />
        <About cta={{ label: "View Our Products", href: "/products" }} />
        <Story button={{ label: "Explore our products", href: "/products" }} />
        <WhyChoose />
        <Commitment />
        <CTA
          primary={{ label: "Request a Quote", href: "/contact#contact" }}
          secondary={{ label: "Browse Products", href: "/products" }}
        />
      </main>
      <Footer />
    </>
  );
}
