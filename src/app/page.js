import About from "@/components/About";
import Categories from "@/components/Categories";
import Faq from "@/components/Faq";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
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
        <Industries />
        <section aria-label="Reviews and FAQ" className="relative mx-auto mt-[1rem] flex w-full max-w-[64rem] flex-col gap-8 px-5 py-6 lg:flex-row lg:items-start lg:gap-0 lg:px-0 lg:py-0 lg:pl-[1.75rem]">
          <span aria-hidden="true" className="pointer-events-none absolute -left-[3rem] bottom-0 hidden h-[5rem] w-[9rem] rounded-full bg-mint/70 blur-2xl lg:block" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-[2rem] bottom-0 hidden h-[6rem] w-[6rem] rounded-full bg-mint/70 blur-2xl lg:block" />
          <Reviews />
          <span aria-hidden="true" className="hidden h-[8.2rem] w-px bg-coral/50 lg:mx-[1.4rem] lg:mt-[0.3rem] lg:block lg:ml-[1.5rem] lg:mr-[2.3rem]" />
          <Faq />
        </section>
      </main>
      <Footer />
    </>
  );
}
