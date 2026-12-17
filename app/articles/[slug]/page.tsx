import { notFound } from "next/navigation"
import { isAdmin } from "@/auth"
import { db, LABEL } from "@/lib/db"
import { day } from "@/components/List"
export const dynamic = "force-dynamic"
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const slug = decodeURIComponent((await params).slug)
  const p = await db.post.findUnique({ where: { slug }, include: { revisions: { select: { id: true } } } })
  if (!p || ((!p.published || p.private) && !(await isAdmin()))) notFound()
  return (
    <main className="read">
      <span className="eyebrow">{LABEL[p.category]} · {day(p.publishedAt)}{p.revisions.length ? ` · edited, ${day(p.updatedAt)}` : ""}</span>
      <h1>{p.title ?? "Note"}</h1>
      {p.excerpt && <p className="dek-read">{p.excerpt}</p>}
      <div className="prose" dangerouslySetInnerHTML={{ __html: p.content }} />
    </main>
  )
}