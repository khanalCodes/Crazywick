import { isAdmin } from "@/auth"
import { db, visible } from "@/lib/db"
import { Card, Feature, day, tag } from "@/components/List"
import NotesSlider from "@/components/NotesSlider"
export const dynamic = "force-dynamic"
const TABS = [["LEARNING", "Learnings"], ["ECONOMY", "Economy & Finance"], ["ARTICLE", "Stocks & News"], ["PREDICTION", "Predictions"]]
const newest = { publishedAt: "desc" as const }
// Note cards show text only; photos appear when the note is opened
const words = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim()

export default async function Home() {
  const where = (await isAdmin()) ? { published: true } : visible
  // Each post is placed on the home page from the admin: Latest writing or Articles
  const place = (name: string, fallback: string[]) => ({
    ...where, category: { not: "NOTE" },
    OR: [{ invalidation: name }, { invalidation: null, category: { in: fallback } }],
  })
  const latest = await db.post.findMany({ where: place("latest", ["ECONOMY", "ARTICLE"]), orderBy: newest, take: 4 })
  const archive = await db.post.findMany({ where: place("articles", ["LEARNING", "PREDICTION"]), orderBy: newest, take: 5 })
  const notes = await db.post.findMany({ where: { ...where, category: "NOTE" }, orderBy: newest, take: 24 })
  return (<>
    <header className="hero">
      <div className="copy">
        <h1>Trade.<br /><em>Before the news.<br />Before the move.</em></h1>
        <p>What I learn, think and predict, kept on the record.</p>
        <div className="hero-links"><a className="pill-black" href="/articles">READ THE LATEST →</a><a className="link-underline" href="/articles?c=PREDICTION">See predictions</a></div>
      </div>
      <div className="hotdesk">
        <div className="hotdesk-head"><b>Latest writing</b><span className="op-arrow">→</span></div>
        <div className="op-boxes">{latest.map((p: any, i: number) => (
          <a key={p.id} href={`/articles/${p.slug}`} className={i === 0 ? "op-box dark" : "op-box"}><span className="hoi-tag">{tag(p)}</span><h5>{p.title ?? "Note"}</h5></a>))}
        </div>
      </div>
    </header>
    {notes.length > 0 && <section id="notes" className="section">
      <div className="section-head"><h2>Notes</h2><span className="note">QUICK THOUGHTS, PHOTOS, IDEAS</span></div>
      <NotesSlider>{notes.map((n: any) => (
        <article key={n.id} className="note-card">
          <span className="eyebrow">{day(n.publishedAt)}{n.content.includes("<img") && " · Photo"}{n.private && <span className="private"> · Private, only you see this</span>}</span>
          <p className="note-text">{n.title && <b>{n.title}. </b>}{words(n.content) || (n.title ? "" : "Photo")}</p>
          <a className="note-open" href={`/articles/${n.slug}`}>Open →</a>
        </article>))}
      </NotesSlider>
    </section>}
    <section id="articles" className="section articles-sec">
      <div className="section-head"><h2>Articles</h2><span className="note">LEARNINGS AND PREDICTIONS</span></div>
      <div className="art-grid">
        <div className="art-main">
          {archive[0] ? <Feature p={archive[0]} /> : <p>Your learnings and predictions will show here.</p>}
          {archive.length > 1 && <div><div className="art-picks-label">MORE WRITING</div><div className="art-picks-grid">{archive.slice(1, 5).map((p: any) => <Card key={p.id} p={p} />)}</div></div>}
        </div>
        <aside className="art-side">
          <div className="art-side-head">BROWSE</div>
          {TABS.map(([k, l], i) => <a key={k} className={i === 0 ? "art-row dark" : "art-row"} href={`/articles?c=${k}`}><div className="art-row-body"><h5>{l}</h5>{k === "PREDICTION" && <span className="row-meta">Daily and weekly</span>}</div></a>)}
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