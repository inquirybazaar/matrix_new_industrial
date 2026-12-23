import BlogPage from "@/components/BlogPage"
import PageHero from "@/components/PageHero";


export const revalidate = 60

export default function Blogs() {
  return (
    <>
        <PageHero
              crumb="Contact Us"
              eyebrow="Let’s Connect"
              title="Get in touch with our team"
              text="Ask about products, bulk supply or partnerships. Call us or send the form below."
              image="/contact_bg.webp"
            />
      <BlogPage/>

     
    </>
  )
}