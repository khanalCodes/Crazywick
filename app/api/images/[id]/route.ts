import { isAdmin } from "@/auth"
import { db, visible } from "@/lib/db"
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  // A photo is public only if a public, published post uses it
  const open = (await isAdmin()) || (await db.post.count({ where: { ...visible, content: { contains: `/api/images/${id}"` } } })) > 0
  const img = open ? await db.image.findUnique({ where: { id } }) : null
  if (!img) return new Response("Not found", { status: 404 })
  return new Response(img.data, { headers: { "Content-Type": img.mime, "Cache-Control": "private, no-store" } })
}
