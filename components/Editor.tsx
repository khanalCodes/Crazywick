"use client"
import { useEffect, useState } from "react"
import { useEditor, useEditorState, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { TextStyleKit } from "@tiptap/extension-text-style"
import Highlight from "@tiptap/extension-highlight"
import TextAlign from "@tiptap/extension-text-align"
import Image from "@tiptap/extension-image"
import { TableKit } from "@tiptap/extension-table"
import { savePost, deletePost } from "@/app/admin/actions"

const INK = ["#171717", "#5f5f5a", "#1267c8", "#16844b", "#b13c3c", "#b35c00", "#6b3fa0", "#7a4a2b"]
const MARK = ["#fff1a8", "#cdeccb", "#cfe3fa", "#fbd3df", "#ffdcb3", "#e4d6f5", "#e6e6e2"]

export default function Editor({ post, saved }: { post: any; saved: boolean }) {
  const key = `draft-${post?.id ?? "new"}`
  const [html, setHtml] = useState<string>(post?.content ?? "")
  const ruleFor = (c: string) => (c === "LEARNING" || c === "PREDICTION" ? "articles" : "latest")
  const [category, setCategory] = useState<string>(post?.category ?? "ARTICLE")
  // The home-page choice is kept in the unused "invalidation" column
  const [place, setPlace] = useState<string>(post?.invalidation ?? ruleFor(post?.category ?? "ARTICLE"))
  const [touched, setTouched] = useState<boolean>(!!post?.invalidation)
  const [open, setOpen] = useState("")
  const ed = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit.configure({ link: { openOnClick: false } }), TextStyleKit, Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }), Image.configure({ resize: { enabled: true } }), TableKit],
    content: post?.content ?? "",
    onUpdate: ({ editor }) => {
      setHtml(editor.getHTML())
      try { localStorage.setItem(key, editor.getHTML()) } catch {}
    },
    editorProps: {
      handlePaste: (_, e) => take(e.clipboardData?.files),
      handleDrop: (_, e) => take(e.dataTransfer?.files),
    },
  })
  useEditorState({ editor: ed, selector: (c) => c.transactionNumber })

  useEffect(() => {
    if (!ed) return
    try {
      if (saved) { localStorage.removeItem(key); localStorage.removeItem("draft-new"); return }
      const d = localStorage.getItem(key)
      if (d && d !== ed.getHTML() && confirm("Restore unsaved writing?")) ed.commands.setContent(d, { emitUpdate: true })
    } catch {}
  }, [ed])

  function take(files?: FileList | null) {
    const list = Array.from(files ?? []).filter((f) => f.type.startsWith("image/"))
    list.forEach(upload)
    return list.length > 0
  }
  async function upload(file: File) {
    const body = new FormData()
    body.set("file", file)
    const res = await fetch("/api/images", { method: "POST", body })
    if (!res.ok) return alert(await res.text())
    ed?.chain().focus().setImage({ src: (await res.json()).url }).run()
  }
  if (!ed) return null
  const run = () => ed.chain().focus()
  const B = (label: string, fn: () => void, on = false) =>
    <button type="button" key={label} aria-pressed={on} onClick={fn}>{label}</button>
  const S = (label: string, opts: string[], fn: (v: string) => void) =>
    <select aria-label={label} value="" onChange={(e) => fn(e.target.value)}>
      <option value="" disabled>{label}</option>{opts.map((o) => <option key={o}>{o}</option>)}
    </select>
  const colours = (label: string, list: string[], set: (c: string) => void, clear: () => void) =>
    <span className="pick">
      {B(`${label} ▾`, () => setOpen(open === label ? "" : label))}
      {open === label && <span className="swatches">
        {list.map((c) => <button type="button" key={c} aria-label={c} style={{ background: c }} onClick={() => { set(c); setOpen("") }} />)}
        {B("✕", () => { clear(); setOpen("") })}
      </span>}
    </span>

  return (
    <form action={savePost}>
      <div className="bar">
        {B("Undo", () => run().undo().run())}{B("Redo", () => run().redo().run())}
        {S("Font", ["DM Sans", "Playfair Display", "Times New Roman", "Arial"], (v) => run().setFontFamily(v).run())}
        {S("Size", ["12", "14", "16", "18", "24", "32"], (v) => run().setFontSize(`${v}px`).run())}
        {S("Heading", ["Normal", "1", "2", "3"], (v) => v === "Normal" ? run().setParagraph().run() : run().setHeading({ level: Number(v) as 1 | 2 | 3 }).run())}
        {S("Line spacing", ["1", "1.15", "1.5", "2"], (v) => run().setLineHeight(v).run())}
        {B("Bold", () => run().toggleBold().run(), ed.isActive("bold"))}
        {B("Italic", () => run().toggleItalic().run(), ed.isActive("italic"))}
        {B("Underline", () => run().toggleUnderline().run(), ed.isActive("underline"))}
        {B("Strike", () => run().toggleStrike().run(), ed.isActive("strike"))}
        {colours("Text colour", INK, (c) => run().setColor(c).run(), () => run().unsetColor().run())}
        {colours("Highlight", MARK, (c) => run().setHighlight({ color: c }).run(), () => run().unsetHighlight().run())}
        {["left", "center", "right", "justify"].map((a) => B(a, () => run().setTextAlign(a).run(), ed.isActive({ textAlign: a })))}
        {B("Bullets", () => run().toggleBulletList().run())}{B("Numbers", () => run().toggleOrderedList().run())}
        {B("Quote", () => run().toggleBlockquote().run())}{B("Divider", () => run().setHorizontalRule().run())}
        {B("Link", () => { const href = prompt("Link address"); if (href) run().setLink({ href }).run(); else if (href === "") run().unsetLink().run() })}
        {B("Table", () => {
          const r = Number(prompt("How many rows?", "3")), c = Number(prompt("How many columns?", "3"))
          if (r > 0 && c > 0) run().insertTable({ rows: Math.min(r, 100), cols: Math.min(c, 30), withHeaderRow: true }).run()
        })}
        <label className="btn">Photo<input type="file" accept="image/*" hidden onChange={(e) => take(e.target.files)} /></label>
      </div>
      {ed.isActive("table") && <div className="bar">
        <b>Table:</b>
        {B("+ Row above", () => run().addRowBefore().run())}{B("+ Row below", () => run().addRowAfter().run())}{B("− Row", () => run().deleteRow().run())}
        {B("+ Column left", () => run().addColumnBefore().run())}{B("+ Column right", () => run().addColumnAfter().run())}{B("− Column", () => run().deleteColumn().run())}
        {B("Merge cells", () => run().mergeCells().run())}{B("Split cell", () => run().splitCell().run())}
        {B("Header row", () => run().toggleHeaderRow().run())}{B("Delete table", () => run().deleteTable().run())}
      </div>}
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <input type="hidden" name="content" value={html} />
      <input name="title" className="title" placeholder="Title (notes can skip it)" defaultValue={post?.title ?? ""} />
      <input name="excerpt" className="dek" maxLength={220} placeholder="Summary line, shown under the title (optional)" defaultValue={post?.excerpt ?? ""} />
      <EditorContent editor={ed} className="paper prose" />
      <div className="bar">
        <select name="category" aria-label="Category" value={category} onChange={(e) => { setCategory(e.target.value); if (!touched) setPlace(ruleFor(e.target.value)) }}>
          <option value="ARTICLE">Stocks & News</option><option value="LEARNING">Learnings</option>
          <option value="ECONOMY">Economy & Finance</option><option value="PREDICTION">Prediction</option><option value="NOTE">Note</option>
        </select>
        {category === "PREDICTION" && <select name="horizon" aria-label="Horizon" defaultValue={post?.horizon ?? "DAILY"}><option value="DAILY">Daily</option><option value="WEEKLY">Weekly</option></select>}
        {category !== "NOTE" && <select name="placement" aria-label="Show on home page under" value={place} onChange={(e) => { setPlace(e.target.value); setTouched(true) }}>
          <option value="latest">Home: Latest writing</option><option value="articles">Home: Articles</option>
        </select>}
        <select name="who" aria-label="Who can see this" defaultValue={post?.private ? "me" : "all"}><option value="all">Everyone</option><option value="me">Only me</option></select>
        <button name="intent" value="draft">{post?.published ? "Unpublish" : "Save draft"}</button>
        <button name="intent" value="publish" className="dark">Publish</button>
        {post && <button formAction={deletePost} onClick={(e) => { if (!confirm("Delete this post?")) e.preventDefault() }}>Delete</button>}
      </div>
    </form>
  )
}