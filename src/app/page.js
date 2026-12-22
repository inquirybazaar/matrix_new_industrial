import About from "@/components/About";
import Categories from "@/components/Categories";
import Commitment from "@/components/Commitment";
import ContactUs from "@/components/ContactUs";
import CTA from "@/components/CTA";
import Faq from "@/components/Faq";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowWeWork from "@/components/HowWeWork";
import Industries from "@/components/Industries";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Reviews from "@/components/Reviews";
import Story from "@/components/Story";
import TissueTransition from "@/components/TissueTransition";
import WhyChoose from "@/components/WhyChoose";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <Marquee/>
        <FeaturedProducts />
        <Categories /> 
        <About />
        <WhyChoose />
        <Commitment/>
        <TissueTransition/>
        <CTA/>
        <HowWeWork/>
        <Story/>
        <Industries />
        <Reviews />
        <Faq />
        <ContactUs/>
      </main>
      <Footer />
    </>
  );
}
