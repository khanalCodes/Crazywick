import type { MetadataRoute } from "next"
import { db, visible } from "@/lib/db"
export const dynamic = "force-dynamic"
const SITE = "https://crazywick.com"
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await db.post.findMany({
    where: { ...visible, category: { not: "NOTE" } },
    select: { slug: true, category: true, updatedAt: true },
    orderBy: { publishedAt: "desc" },
  })
  const now = new Date()
  const pages: MetadataRoute.Sitemap = [
    { url: SITE, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE}/articles`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/disclaimer`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE}/editorial-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ]
  return [
    ...pages,
    ...posts.map((p: any) => ({
      url: `${SITE}/articles/${encodeURIComponent(p.slug)}`,
      lastModified: p.updatedAt,
      changeFrequency: p.category === "PREDICTION" ? ("weekly" as const) : ("monthly" as const),
      priority: p.category === "PREDICTION" ? 0.7 : 0.8,
    })),
  ]
}