// Copies articles and predictions into the new database. Only reads the old one.
// Run: OLD_DATABASE_URL=... DATABASE_URL=... node scripts/migrate-old.mjs
import pg from "pg"

const { OLD_DATABASE_URL, DATABASE_URL } = process.env
if (!OLD_DATABASE_URL || !DATABASE_URL || OLD_DATABASE_URL === DATABASE_URL)
  throw new Error("Set OLD_DATABASE_URL and DATABASE_URL to two different databases")

// Timestamps have no time zone: pass them through as text so they don't shift
pg.types.setTypeParser(1114, (v) => v)

const oldDb = new pg.Client({ connectionString: OLD_DATABASE_URL })
const newDb = new pg.Client({ connectionString: DATABASE_URL })

const html = (t) =>
  !t ? "" : t.trim().startsWith("<") ? t
    : t.replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("")

const categoryFor = (name = "") =>
  /learn/i.test(name) ? "LEARNING" : /econom|financ|macro/i.test(name) ? "ECONOMY" : "ARTICLE"

async function insert(row) {
  const keys = Object.keys(row)
  const res = await newDb.query(
    `INSERT INTO "Post" (${keys.map((k) => `"${k}"`).join(",")})
     VALUES (${keys.map((_, i) => `$${i + 1}`).join(",")}) ON CONFLICT DO NOTHING`,
    Object.values(row))
  return res.rowCount
}

await oldDb.connect()
await newDb.connect()
await newDb.query("BEGIN")

const articles = (await oldDb.query(
  `SELECT a.*, c.name AS "categoryName" FROM articles a
   LEFT JOIN categories c ON c.id = a."categoryId" WHERE a."deletedAt" IS NULL`)).rows
const predictions = (await oldDb.query(
  `SELECT * FROM predictions WHERE "deletedAt" IS NULL`)).rows

let a = 0, p = 0
for (const r of articles) {
  a += await insert({
    id: r.id, slug: r.slug, category: categoryFor(r.categoryName), title: r.title,
    content: r.content, excerpt: r.excerpt, coverImage: r.coverImage,
    published: r.status === "PUBLISHED", publishedAt: r.publishedAt,
    createdAt: r.createdAt, updatedAt: r.updatedAt,
  })
}
for (const r of predictions) {
  p += await insert({
    id: r.id, slug: `prediction-${r.id}`, category: "PREDICTION", title: r.title,
    content: html(r.thesis) + html(r.confidenceNote),
    published: true, publishedAt: r.publishedAt, createdAt: r.createdAt, updatedAt: r.updatedAt,
    asset: r.asset, direction: r.direction, probability: r.probability, target: r.target,
    timeframe: r.timeframe, outcome: r.status, outcomeNote: r.outcomeNote,
  })
}

await newDb.query("COMMIT")
console.log(`Articles: ${a} copied of ${articles.length}. Predictions: ${p} copied of ${predictions.length}.`)

const local = articles.filter((r) => `${r.coverImage} ${r.content}`.includes("/uploads/"))
if (local.length) console.log("Check images in:", local.map((r) => r.slug).join(", "))

await oldDb.end()
await newDb.end()
