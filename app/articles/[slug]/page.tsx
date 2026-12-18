import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { isAdmin } from "@/auth"
import { db, LABEL } from "@/lib/db"
import { day } from "@/components/List"
export const dynamic = "force-dynamic"

const plain = (h: string, n = 160) => { const t = h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t }
const find = async (params: Promise<{ slug: string }>) => db.post.findUnique({ where: { slug: decodeURIComponent((await params).slug) }, include: { revisions: { select: { id: true } } } })

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await find(params)
  if (!p || !p.published || p.private) return { robots: { index: false, follow: false } }
  const title = p.title ?? "Note"
  const description = p.excerpt ?? plain(p.content)
  const url = `/articles/${encodeURIComponent(p.slug)}`
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, publishedTime: p.publishedAt?.toISOString(), modifiedTime: p.updatedAt.toISOString() },
    twitter: { card: "summary", title, description },
  }
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const p = await find(params)
  if (!p || ((!p.published || p.private) && !(await isAdmin()))) notFound()
  const ld = {
    "@context": "https://schema.org", "@type": "Article",
    headline: p.title ?? "Note", description: p.excerpt ?? plain(p.content),
    datePublished: p.publishedAt?.toISOString(), dateModified: p.updatedAt.toISOString(),
    author: { "@type": "Organization", name: "CrazyWick" }, publisher: { "@type": "Organization", name: "CrazyWick" },
    mainEntityOfPage: `https://crazywick.com/articles/${encodeURIComponent(p.slug)}`,
  }
  return (
    <main className="read">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <span className="eyebrow">{LABEL[p.category]} · {day(p.publishedAt)}{p.revisions.length ? ` · edited, ${day(p.updatedAt)}` : ""}</span>
      <h1>{p.title ?? "Note"}</h1>
      {p.excerpt && <p className="dek-read">{p.excerpt}</p>}
      <div className="prose" dangerouslySetInnerHTML={{ __html: p.content }} />
    </main>
  )
}