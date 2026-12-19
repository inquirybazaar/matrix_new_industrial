import BuyingSteps from "@/components/BuyingSteps";
import Categories from "@/components/Categories";
import ContactBanner from "@/components/ContactBanner";
import Faq from "@/components/Faq";
import FeaturedMachines from "@/components/FeaturedMachines";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Navbar from "@/components/Navbar";
import QuoteForm from "@/components/QuoteForm";
import Services from "@/components/Services";
import SizingGuide from "@/components/SizingGuide";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Categories />
        <FeaturedMachines />
        <Services />
        <SizingGuide />
        <Industries />
        <BuyingSteps />
        <ContactBanner />
        <Faq />
        <QuoteForm />
      </main>
      <Footer />
    </>
  );
}
