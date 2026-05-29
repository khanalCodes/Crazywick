import { prisma } from "@/lib/prisma"
import AdminCard from "@/components/AdminCard"

export default async function AdminPredictionsPage() {
  const predictions = await prisma.prediction.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 26, color: "#1a1a18" }}>Predictions</h1>
      </div>

      {predictions.length === 0 ? (
        <p style={{ color: "#6b6b63", fontSize: 14 }}>No predictions yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {predictions.map((p: any) => (
            <AdminCard
              key={p.id}
              title={p.title}
              subtitle={`${p.category ?? ""} · ${new Date(p.createdAt).toLocaleDateString()}`}
              badge={
                p.status === "CORRECT"
                  ? { label: "Correct", color: "#1D9E75", bg: "#f0faf6" }
                  : p.status === "WRONG"
                  ? { label: "Wrong", color: "#E24B4A", bg: "#fef0f0" }
                  : p.status === "PENDING"
                  ? { label: "Pending", color: "#c07a00", bg: "#fff8e6" }
                  : { label: p.status ?? "—", color: "#aaa9a0", bg: "#f5f5f3" }
              }
              viewHref={`/predictions/${p.id}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}