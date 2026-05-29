import { prisma } from "@/lib/prisma"
import Link from "next/link"
import AdminCard from "@/components/AdminCard"

export default async function AdminArticlesPage() {
  const articles = await prisma.article.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
    include: { category: true },
  })

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 26, color: "#1a1a18" }}>Articles</h1>
        <Link href="/admin/articles/new" style={{ backgroundColor: "#1D9E75", color: "#fff", padding: "10px 20px", borderRadius: 8, textDecoration: "none", fontSize: 14, fontWeight: 500 }}>
          + New Article
        </Link>
      </div>

      {articles.length === 0 ? (
        <p style={{ color: "#6b6b63", fontSize: 14 }}>No articles yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {articles.map((a: any) => (
            <AdminCard
              key={a.id}
              title={a.title}
              subtitle={`${a.category.name} · ${a.status} · ${new Date(a.createdAt).toLocaleDateString()}`}
              badge={
                a.status === "PUBLISHED"
                  ? { label: "Published", color: "#1D9E75", bg: "#f0faf6" }
                  : a.status === "DRAFT"
                  ? { label: "Draft", color: "#c07a00", bg: "#fff8e6" }
                  : { label: a.status, color: "#aaa9a0", bg: "#f5f5f3" }
              }
              editHref={`/admin/articles/${a.id}/edit`}
              viewHref={`/articles/${a.slug}`}
              deleteEndpoint={`/api/admin/articles/${a.id}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}