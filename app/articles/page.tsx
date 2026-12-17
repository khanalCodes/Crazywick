import { isAdmin } from "@/auth"
import { db, visible } from "@/lib/db"
import { Cards } from "@/components/List"
export const dynamic = "force-dynamic"
const TABS = [["", "All"], ["LEARNING", "Learnings"], ["ECONOMY", "Economy & Finance"], ["ARTICLE", "Stocks & News"], ["PREDICTION", "Predictions"]]
const SUB = [["", "All predictions"], ["DAILY", "Daily"], ["WEEKLY", "Weekly"]]
export default async function Articles({ searchParams }: { searchParams: Promise<{ c?: string; h?: string }> }) {
  const sp = await searchParams
  const c = TABS.some(([k]) => k === sp.c) ? sp.c! : ""
  const h = c === "PREDICTION" && (sp.h === "DAILY" || sp.h === "WEEKLY") ? sp.h : ""
  const filter = !c ? { category: { not: "NOTE" } } : { category: c, ...(h ? { horizon: h } : {}) }
  const posts = await db.post.findMany({ where: { ...((await isAdmin()) ? { published: true } : visible), ...filter }, orderBy: { publishedAt: "desc" } })
  return (
    <section className="section articles-sec">
      <div className="section-head"><h2>{c === "PREDICTION" ? "Predictions" : "Articles"}</h2><span className="note">{posts.length} POSTS</span></div>
      <div className="tabs"><div className="grp-toggle">{TABS.map(([k, l]) => <a key={l} className={k === c ? "grp-btn active" : "grp-btn"} href={k ? `?c=${k}` : "/articles"}>{l}</a>)}</div></div>
      {c === "PREDICTION" && <div className="tabs subtabs"><div className="grp-toggle">{SUB.map(([k, l]) => <a key={l} className={k === h ? "grp-btn active" : "grp-btn"} href={k ? `?c=PREDICTION&h=${k}` : "?c=PREDICTION"}>{l}</a>)}</div></div>}
      <Cards posts={posts} />
    </section>
  )
}