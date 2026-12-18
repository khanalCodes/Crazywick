"use server"
import { redirect } from "next/navigation"
import { isAdmin } from "@/auth"
import { db } from "@/lib/db"
export async function savePost(form: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized")
  const s = (k: string) => String(form.get(k) ?? "").trim()
  const id = s("id"), title = s("title"), category = s("category")
  const published = s("intent") === "publish"
  const old = id ? await db.post.findUnique({ where: { id } }) : null
  const data = {
    invalidation: category === "NOTE" ? null : s("placement") === "articles" ? "articles" : "latest",
    title: title || null, excerpt: s("excerpt").slice(0, 220) || null, category, content: s("content"), published,
    private: s("who") === "me",
    horizon: category === "PREDICTION" ? s("horizon") : null,
    publishedAt: old?.publishedAt ?? (published ? new Date() : null),
  }
  if (old?.published) await db.postRevision.create({ data: { postId: id, snapshot: JSON.parse(JSON.stringify(old)) } })
  const slug = `${title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").slice(0, 60) || "note"}-${Date.now().toString(36)}`
  const post = old ? await db.post.update({ where: { id }, data }) : await db.post.create({ data: { ...data, slug } })
  redirect(`/admin?id=${post.id}&saved=1`)
}
export async function deletePost(form: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized")
  const id = String(form.get("id"))
  await db.postRevision.deleteMany({ where: { postId: id } })
  await db.post.delete({ where: { id } })
  redirect("/admin")
}