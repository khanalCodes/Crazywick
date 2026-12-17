import { isAdmin } from "@/auth"
import { db, visible } from "@/lib/db"
import { Card, Feature, day, tag } from "@/components/List"
export const dynamic = "force-dynamic"
const TABS = [["LEARNING", "Learnings"], ["ECONOMY", "Economy & Finance"], ["ARTICLE", "Stocks & News"], ["PREDICTION", "Predictions"]]
export default async function Home() {
  const where = (await isAdmin()) ? { published: true } : visible
  const posts = await db.post.findMany({ where: { ...where, category: { not: "NOTE" } }, orderBy: { publishedAt: "desc" }, take: 10 })
  const notes = await db.post.findMany({ where: { ...where, category: "NOTE" }, orderBy: { publishedAt: "desc" }, take: 9 })
  return (<>
    <header className="hero">
      <div className="copy">
        <h1>Trade.<br /><em>Before the news.<br />Before the move.</em></h1>
        <p>What I learn, think and predict, kept on the record.</p>
        <div className="hero-links"><a className="pill-black" href="/articles">READ THE LATEST →</a><a className="link-underline" href="/articles?c=PREDICTION">See predictions</a></div>
      </div>
      <div className="hotdesk">
        <div className="hotdesk-head"><b>Latest writing</b><span className="op-arrow">→</span></div>
        <div className="op-boxes">{posts.slice(0, 4).map((p: any, i: number) => (
          <a key={p.id} href={`/articles/${p.slug}`} className={i === 0 ? "op-box dark" : "op-box"}><span className="hoi-tag">{tag(p)}</span><h5>{p.title ?? "Note"}</h5></a>))}
        </div>
      </div>
    </header>
    {notes.length > 0 && <section id="notes" className="section">
      <div className="section-head"><h2>Notes</h2><span className="note">QUICK THOUGHTS, PHOTOS, IDEAS</span></div>
      <div className="note-grid">{notes.map((n: any) => (
        <article key={n.id} className="note-card"><span className="eyebrow">{day(n.publishedAt)}{n.private && <span className="private"> · Private, only you see this</span>}</span>
          {n.title && <h3>{n.title}</h3>}<div className="prose" dangerouslySetInnerHTML={{ __html: n.content }} /></article>))}</div>
    </section>}
    <section id="articles" className="section articles-sec">
      <div className="section-head"><h2>Articles</h2><span className="note">ARCHIVE</span></div>
      <div className="art-grid">
        <div className="art-main">
          {posts[0] && <Feature p={posts[0]} />}
          {posts.length > 1 && <div><div className="art-picks-label">MORE WRITING</div><div className="art-picks-grid">{posts.slice(1, 5).map((p: any) => <Card key={p.id} p={p} />)}</div></div>}
        </div>
        <aside className="art-side">
          <div className="art-side-head">BROWSE</div>
          {TABS.map(([k, l]) => <a key={k} className="art-row" href={`/articles?c=${k}`}><div className="art-row-body"><h5>{l}</h5>{k === "PREDICTION" && <span className="row-meta">Daily and weekly</span>}</div></a>)}
          <a className="art-side-more" href="/articles"><span>All articles</span><span>→</span></a>
        </aside>
      </div>
    </section>
    <section id="about" className="section about">
      <div className="about-inner2">
        <div className="about-left"><div className="eyebrow">About</div><h2>Not a news site.<br />A way of thinking.</h2></div>
        <div className="about-right">
          <p>CrazyWick is where market observations, economics, analysis and predictions live together. The goal is not to sound certain. It is to make the reasoning clear enough that you can disagree with it, test it, and come back later.</p>
          <p>Learnings, notes and calls are written down as they happen, so time can test them.</p>
          <div className="about-points">
            <div><strong>Market</strong><span>Practical lessons and the mechanics behind price — what actually moves the tape.</span></div>
            <div><strong>Economics</strong><span>Personal theory and perspective on growth, employment, quality and policy.</span></div>
            <div><strong>Record</strong><span>Predictions stay visible so the thinking can be judged after the fact.</span></div>
          </div>
        </div>
      </div>
    </section>
  </>)
}