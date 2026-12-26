import About from "@/components/About";
import Categories from "@/components/Categories";
import ChaiSpill from "@/components/ChaiSpill";
import Commitment from "@/components/Commitment";
import ContactUs from "@/components/ContactUs";
import CTA from "@/components/CTA";
import Faq from "@/components/Faq";
import FeaturedProducts from "@/components/FeaturedProducts";
import Hero from "@/components/Hero";
import HowWeWork from "@/components/HowWeWork";
import Industries from "@/components/Industries";
import LogoNapkin from "@/components/LogoNapkin";
import Marquee from "@/components/Marquee";
import Reviews from "@/components/Reviews";
import SliderImageGap from "@/components/SliderImageGap";
import Story from "@/components/Story";
import TissueTransition from "@/components/TissueTransition";
import WhyChoose from "@/components/WhyChoose";

export default function Home() {
  return (
    <>
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <Marquee/>
        <div className="relative z-10"><FeaturedProducts /></div>
        <SliderImageGap />
        <div className="relative z-10"><Categories /></div>
        <About />
           <Industries />
        {/* <WhyChoose /> */}
        <Commitment/>
        <TissueTransition/>
        
  
          {/* <HowWeWork/> */}
         <ChaiSpill/>
       <Story/>
       <LogoNapkin/>
     
        <Reviews />
          <CTA/>
        <Faq />
        {/* <ContactUs/> */}
      </main>
    </>
  );
}