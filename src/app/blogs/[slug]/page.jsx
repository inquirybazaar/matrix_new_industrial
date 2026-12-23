import Link from "next/link"
import { notFound } from "next/navigation"
import { getBlog, thumb } from "@/lib/blogs"

export const revalidate = 60

const plainText = (html = "") => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()

export async function generateMetadata({ params }) {
  const { slug } = await params
  const blog = await getBlog(slug)
  if (!blog) return {}
  return {
    title: blog.metaTitle || `${blog.title} | Matrix`,
    description: blog.metaDescription || plainText(blog.content).slice(0, 160),
    openGraph: { images: [blog.image] },
  }
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params
  const blog = await getBlog(slug)
  if (!blog) notFound()

  return (
    <>
      {/* Hero */}
      <header className="relative isolate overflow-hidden bg-[#253970] px-5 pb-[7rem] pt-[2.5rem] text-center text-white">
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_0%,rgba(245,166,35,0.22),transparent_45%),radial-gradient(circle_at_90%_100%,rgba(120,160,255,0.28),transparent_50%)]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-[42rem]">
          <nav aria-label="Breadcrumb" className="flex justify-center gap-2 text-[0.7rem] font-semibold text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blogs" className="hover:text-white">Blogs</Link>
          </nav>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-[#f5a623]" aria-hidden="true" />
          <h1 className="mt-4 text-balance break-words text-[length:clamp(1.5rem,3.4vw,2.5rem)] leading-[1.2]">
            {blog.title}
          </h1>
        </div>
      </header>

      {/* Cover image, overlapping the hero */}
      <div className="relative z-10 mx-auto -mt-[5rem] w-full max-w-[52rem] px-4">
        <img
          src={thumb(blog.image, 1600)}
          alt={blog.title}
          fetchPriority="high"
          className="aspect-[16/9] w-full rounded-[1.25rem] bg-slate-100 object-cover shadow-[0_1.2rem_3rem_rgba(15,40,90,0.22)]"
        />
      </div>

      <div className="mx-auto grid w-full max-w-[60rem] gap-10 px-5 py-[2.5rem] lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-12">
        <article className="min-w-0">
          <div className="blog-content" dangerouslySetInnerHTML={{ __html: blog.content }} />

          <div className="mt-10 border-t border-slate-200 pt-6">
            <Link href="/blogs" className="text-[0.8rem] font-semibold text-[#253970] hover:underline">
              ← Back to all blogs
            </Link>
          </div>
        </article>

        <aside className="lg:sticky lg:top-[5rem] lg:self-start">
          <div className="rounded-2xl bg-[#253970] p-6 text-white shadow-[0_0.9rem_2.2rem_rgba(15,40,90,0.18)]">
            <h2 className="text-[1.1rem] leading-snug">Need tissues in bulk?</h2>
            <p className="mt-2 text-[0.75rem] leading-relaxed text-white/75">
              Tell us what you need and our team will get back to you with a quote.
            </p>
            <Link
              href="/contact"
              className="mt-5 block rounded-full bg-[#f5a623] px-5 py-3 text-center text-[0.8rem] font-bold text-[#0b2a5b] transition hover:brightness-95"
            >
              Get a quote
            </Link>
          </div>
        </aside>
      </div>
    </>
  )
}