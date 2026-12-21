import About from "@/components/About";
import Categories from "@/components/Categories";
import CTA from "@/components/CTA";
import Faq from "@/components/Faq";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowWeWork from "@/components/HowWeWork";
import Industries from "@/components/Industries";
import Navbar from "@/components/Navbar";
import Reviews from "@/components/Reviews";
import TissueTransition from "@/components/TissueTransition";
import WhyChoose from "@/components/WhyChoose";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <Categories />
        <FeaturedProducts />
        <About />
        <WhyChoose />
        <TissueTransition/>
        <CTA/>
        <HowWeWork/>
        <Industries />
        <Reviews />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
