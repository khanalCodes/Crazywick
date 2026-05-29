import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  if ((session.user as { role?: string }).role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 })

  const { id } = await params
  if (!id) return NextResponse.json({ error: "Analysis ID required" }, { status: 400 })

  try {
    const analysis = await prisma.analysis.findUnique({ where: { id }, select: { id: true } })
    if (!analysis) return NextResponse.json({ error: "Analysis not found" }, { status: 404 })

    await prisma.analysis.delete({ where: { id } })
    return NextResponse.json({ success: true, deleted: id }, { status: 200 })
  } catch (error) {
    console.error("[DELETE /api/admin/analysis/:id]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  if ((session.user as { role?: string }).role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 })

  const { id } = await params
  const body = await req.json()

  try {
    const updated = await prisma.analysis.update({
      where: { id },
      data: { ...body, updatedAt: new Date() },
    })
    return NextResponse.json({ success: true, analysis: updated }, { status: 200 })
  } catch (error) {
    console.error("[PATCH /api/admin/analysis/:id]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}