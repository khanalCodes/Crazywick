import { auth, isAdmin, signIn, signOut } from "@/auth"
import { db, LABEL } from "@/lib/db"
import Editor from "@/components/Editor"
export const dynamic = "force-dynamic"

export default async function Admin({ searchParams }: { searchParams: Promise<{ id?: string; saved?: string }> }) {
  if (!(await isAdmin()))
    return (
      <main className="admin">
        <h2>CrazyWick Admin</h2>
        <p>Only the site owner can sign in.</p>
        <form action={async () => { "use server"; await signIn("google", { redirectTo: "/admin" }, { prompt: "login" }) }}>
          <button className="signin">Sign in with Google</button>
        </form>
      </main>
    )
  const email = (await auth())?.user?.email
  const { id, saved } = await searchParams
  const post = id ? await db.post.findUnique({ where: { id } }) : null
  const all = await db.post.findMany({ orderBy: { updatedAt: "desc" }, select: { id: true, title: true, category: true, published: true } })
  return (
    <>
      <div className="admin-bar">
        <b>CrazyWick Admin</b>
        <a href="/admin">New post</a>
        <a href="/">View site</a>
        <span className="who">{email}</span>
        <form action={async () => { "use server"; await signOut({ redirectTo: "/admin" }) }}><button className="logout">Logout</button></form>
      </div>
      <main className="admin">
        {saved && <p role="status">Saved</p>}
        <Editor key={post?.id ?? "new"} post={post} saved={!!saved} />
        <h2>Your posts</h2>
        {all.map((p: any) => <p key={p.id}><a href={`/admin?id=${p.id}`}>{p.title ?? "Untitled note"}</a> <small>{LABEL[p.category]}{p.published ? "" : " · draft"}</small></p>)}
      </main>
    </>
  )
}