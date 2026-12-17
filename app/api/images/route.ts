import { isAdmin } from "@/auth"
import { db } from "@/lib/db"
export async function POST(req: Request) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 })
  const f = (await req.formData()).get("file") as File | null
  if (!f || !/^image\/(png|jpeg|webp|gif)$/.test(f.type) || f.size > 4_000_000)
    return new Response("Use a PNG, JPEG, WebP or GIF under 4 MB", { status: 400 })
  const img = await db.image.create({ data: { mime: f.type, data: new Uint8Array(await f.arrayBuffer()) } })
  return Response.json({ url: `/api/images/${img.id}` })
}
