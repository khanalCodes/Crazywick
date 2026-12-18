import { LABEL } from "@/lib/db"
export const day = (d?: Date | null) => d?.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kathmandu" }) ?? "Draft"
export const tag = (p: any) => `${p.horizon ? `${p.horizon.toLowerCase()} ` : ""}${LABEL[p.category]} · ${day(p.publishedAt)}`

export function Feature({ p }: { p: any }) {
  return (
    <a href={`/articles/${p.slug}`} className="art-feature dark">
      <div className="art-feature-body">
        <span className="eyebrow">{tag(p)}{p.private ? " · only you" : ""}</span>
        <h3>{p.title ?? "Note"}</h3>
        {p.excerpt && <p>{p.excerpt}</p>}
        <div className="art-feature-foot"><span className="meta">Read →</span></div>
      </div>
    </a>
  )
}
export function Card({ p }: { p: any }) {
  return (
    <a href={`/articles/${p.slug}`} className="art-pick">
      <div className="art-pick-body"><span className="cat">{tag(p)}{p.private ? " · only you" : ""}</span><h4>{p.title ?? "Note"}</h4>{p.excerpt && <p className="pick-dek">{p.excerpt}</p>}</div>
    </a>
  )
}
export function Cards({ posts }: { posts: any[] }) {
  return posts.length ? <div className="art-picks-grid">{posts.map((p) => <Card key={p.id} p={p} />)}</div> : <p>Nothing here yet.</p>
}