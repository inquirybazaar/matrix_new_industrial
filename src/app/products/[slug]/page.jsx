import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { getProduct, productRange } from "@/data/products";
import PageHero from "@/components/PageHero";

export const dynamicParams = false; // unknown addresses show the 404 page

export function generateStaticParams() {
  return productRange.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: `Papyrus ${product.name} | Matrix Tissues`, description: product.text };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  // key resets the selected image and pack when moving between products
  return (
    <main className="overflow-x-clip">
     <PageHero
  crumb={product.name}
  eyebrow="Our Products"
  title={`Papyrus ${product.name}`}
  text={product.highlights.join(" · ")}
  image="/contact_bg.webp"
/>
      <ProductDetail key={product.id} product={product} />
    </main>
  );
}
