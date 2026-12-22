import ContactUs from "@/components/ContactUs";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Contact Us | Matrix Tissues",
  description: "Contact Matrix Tissues for product details, bulk enquiries and partnership opportunities.",
};

const MAP_QUERY = encodeURIComponent("I-237, Sector 3, Bawana Industrial Area, Delhi 110039");

export default function ContactPage() {
  return (
    <>
      <main className="flex-1 overflow-x-clip">
        <PageHero
          crumb="Contact Us"
          eyebrow="Let’s Connect"
          title="Get in touch with our team"
          text="Ask about products, bulk supply or partnerships. Call us or send the form below."
          image="/contact_bg.webp"
        />
        <ContactUs />
        <section aria-label="Our location" className="mx-auto w-full max-w-[72rem] px-[1.25rem] pb-[3rem]">
          <iframe
            title="Map showing Matrix Tissues, Bawana Industrial Area, Delhi"
            src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[18rem] w-full rounded-[1.5rem] border-0"
          />
        </section>
      </main>
    </>
  );
}
