import { prisma } from "@/lib/prisma"
import Link from "next/link"
import AdminCard from "@/components/AdminCard"

export default async function AdminJournalPage() {
  const entries = await prisma.journalEntry.findMany({
    where: { deletedAt: null },
    orderBy: { openedAt: "desc" },
  })

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 26, color: "#1a1a18" }}>Journal</h1>
        <Link href="/admin/journal/new" style={{ backgroundColor: "#1D9E75", color: "#fff", padding: "10px 20px", borderRadius: 8, textDecoration: "none", fontSize: 14, fontWeight: 500 }}>
          + New Entry
        </Link>
      </div>

      {entries.length === 0 ? (
        <p style={{ color: "#6b6b63", fontSize: 14 }}>No journal entries yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {entries.map((e: any) => (
            <AdminCard
              key={e.id}
              title={`${e.asset} — ${e.direction}`}
              subtitle={`${e.market} · Entry: ${Number(e.entryPrice)} · ${new Date(e.openedAt).toLocaleDateString()}`}
              badge={
                e.result === "WIN"
                  ? { label: "Win", color: "#1D9E75", bg: "#f0faf6" }
                  : e.result === "LOSS"
                  ? { label: "Loss", color: "#E24B4A", bg: "#fef0f0" }
                  : e.result === "OPEN"
                  ? { label: "Open", color: "#c07a00", bg: "#fff8e6" }
                  : { label: e.result, color: "#aaa9a0", bg: "#f5f5f3" }
              }
              expandedContent={
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {e.reasoning && <span><strong>Reasoning:</strong> {e.reasoning.slice(0, 150)}{e.reasoning.length > 150 ? "…" : ""}</span>}
                  {e.pnl !== null && <span><strong>PnL:</strong> {Number(e.pnl)}</span>}
                  {e.lessons && <span><strong>Lessons:</strong> {e.lessons.slice(0, 150)}{e.lessons.length > 150 ? "…" : ""}</span>}
                </div>
              }
              editHref={`/admin/journal/${e.id}/edit`}
              viewHref={`/journal/${e.id}`}
              deleteEndpoint={`/api/admin/journal/${e.id}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}