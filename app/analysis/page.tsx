import { prisma } from "@/lib/prisma"
import AnalysisClient from "@/components/AnalysisClient"

export const metadata = {
  title: "Analysis — CrazyWick",
  description: "Technical analysis, bias, key levels, and chart breakdowns.",
}

type RawAnalysis = Awaited<ReturnType<typeof prisma.analysis.findMany>>[number]

const toArray = (val: unknown): string[] => {
  if (Array.isArray(val)) return val.map(String).filter(Boolean)
  if (typeof val === "string") return val.split(",").map((s) => s.trim()).filter(Boolean)
  return []
}

export default async function AnalysisPage() {
  const raw = await prisma.analysis.findMany({
    where: { deletedAt: null, isPublic: true },
    orderBy: { createdAt: "desc" },
  })

  const analyses = raw.map((a: RawAnalysis) => ({
    id: a.id,
    asset: a.asset,
    symbol: a.symbol,
    bias: a.bias,
    thesis: a.thesis,
    watchFor: a.watchFor ?? null,
    imageUrl: a.imageUrl ?? null,
    supportLevels: toArray(a.supportLevels),
    resistanceLevels: toArray(a.resistanceLevels),
    keyLevels: toArray(a.keyLevels),
    createdAt: a.createdAt.toISOString(),
  }))

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 36, fontWeight: 700, color: "#1a1a18", marginBottom: 8 }}>
          Analysis
        </h1>
        <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: 15, color: "#6b6b63" }}>
          Technical analysis, directional bias, and key levels across global markets.
        </p>
      </div>
      <AnalysisClient analyses={analyses} />
    </main>
  )
}
