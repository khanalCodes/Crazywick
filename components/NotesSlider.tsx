"use client"
import { useEffect, useRef, useState } from "react"

// Two rows of notes; extra notes slide in sideways
export default function NotesSlider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [more, setMore] = useState(false)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(true)
  const update = () => {
    const el = ref.current
    if (!el) return
    setMore(el.scrollWidth > el.clientWidth + 4)
    setAtStart(el.scrollLeft < 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }
  useEffect(() => {
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])
  const go = (dir: number) => ref.current?.scrollBy({ left: dir * (ref.current.clientWidth + 20), behavior: "smooth" })
  return (
    <div className="notes-wrap">
      <div className="note-slider" ref={ref} onScroll={update}>{children}</div>
      {more && !atStart && <button type="button" className="note-arrow prev" aria-label="Earlier notes" onClick={() => go(-1)}>←</button>}
      {more && !atEnd && <button type="button" className="note-arrow next" aria-label="More notes" onClick={() => go(1)}>→</button>}
    </div>
  )
}