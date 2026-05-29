"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface AdminCardAction {
  label: string
  href?: string
  onClick?: () => void
  variant?: "default" | "danger" | "view"
}

interface AdminCardProps {
  title: string
  subtitle: string
  badge?: { label: string; color: string; bg: string }
  expandedContent?: React.ReactNode
  editHref?: string
  viewHref?: string
  deleteEndpoint?: string
  onDeleted?: () => void
}

export default function AdminCard({
  title,
  subtitle,
  badge,
  expandedContent,
  editHref,
  viewHref,
  deleteEndpoint,
  onDeleted,
}: AdminCardProps) {
  const router = useRouter()
  const [expanded, setExpanded] = useState(false)
  const [deleteState, setDeleteState] = useState<"idle" | "confirming" | "deleting" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [hovered, setHovered] = useState(false)

  async function handleDelete() {
    if (!deleteEndpoint) return
    setDeleteState("deleting")
    try {
      const res = await fetch(deleteEndpoint, { method: "DELETE" })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? `Delete failed (${res.status})`)
      }
      onDeleted?.()
      router.refresh()
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Delete failed.")
      setDeleteState("error")
    }
  }

  return (
    <div
      style={{
        backgroundColor: hovered ? "#f0f0ec" : "#f7f6f3",
        border: `1px solid ${expanded ? "rgba(29,158,117,0.25)" : "rgba(0,0,0,0.08)"}`,
        borderRadius: 10,
        overflow: "hidden",
        transition: "all 0.15s ease",
        cursor: "pointer",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Main row */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
            <span style={{ fontWeight: 600, color: "#1a1a18", fontSize: 15, fontFamily: "DM Sans, sans-serif" }}>
              {title}
            </span>
            {badge && (
              <span style={{
                fontSize: 11, padding: "2px 8px", borderRadius: 20, fontWeight: 700,
                background: badge.bg, color: badge.color, fontFamily: "DM Sans, sans-serif",
              }}>
                {badge.label}
              </span>
            )}
          </div>
          <div style={{ color: "#6b6b63", fontSize: 13, fontFamily: "DM Sans, sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {subtitle}
          </div>
        </div>

        {/* Chevron */}
        <div style={{
          flexShrink: 0,
          color: "#aaa9a0",
          fontSize: 12,
          transition: "transform 0.2s ease",
          transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
        }}>
          ▼
        </div>
      </div>

      {/* Expanded panel */}
      {expanded && (
        <div style={{
          borderTop: "1px solid rgba(0,0,0,0.06)",
          padding: "16px 24px",
          backgroundColor: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}>
          {/* Extra content slot */}
          {expandedContent && (
            <div style={{ flex: 1, fontSize: 13, color: "#6b6b63", fontFamily: "DM Sans, sans-serif" }}>
              {expandedContent}
            </div>
          )}

          {/* Actions */}
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            {viewHref && (
              <Link
                href={viewHref}
                target="_blank"
                onClick={(e) => e.stopPropagation()}
                style={{
                  padding: "7px 14px", borderRadius: 7,
                  border: "1px solid rgba(0,0,0,0.10)",
                  fontSize: 13, color: "#6b6b63",
                  textDecoration: "none", fontFamily: "DM Sans, sans-serif",
                }}
              >
                View →
              </Link>
            )}
            {editHref && (
              <Link
                href={editHref}
                onClick={(e) => e.stopPropagation()}
                style={{
                  padding: "7px 14px", borderRadius: 7,
                  border: "1px solid rgba(0,0,0,0.10)",
                  fontSize: 13, color: "#1a1a18",
                  textDecoration: "none", fontFamily: "DM Sans, sans-serif",
                  fontWeight: 500,
                }}
              >
                Edit
              </Link>
            )}
            {deleteEndpoint && deleteState === "idle" && (
              <button
                onClick={(e) => { e.stopPropagation(); setDeleteState("confirming") }}
                style={{
                  padding: "7px 14px", borderRadius: 7,
                  border: "1px solid rgba(226,75,74,0.25)",
                  fontSize: 13, color: "#E24B4A",
                  background: "transparent", cursor: "pointer",
                  fontFamily: "DM Sans, sans-serif", fontWeight: 500,
                }}
              >
                Delete
              </button>
            )}
            {deleteState === "confirming" && (
              <>
                <span style={{ fontSize: 13, color: "#6b6b63", fontFamily: "DM Sans, sans-serif" }}>Sure?</span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete() }}
                  style={{ padding: "7px 14px", borderRadius: 7, background: "#E24B4A", color: "#fff", border: "none", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
                >
                  Yes, delete
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setDeleteState("idle") }}
                  style={{ padding: "7px 14px", borderRadius: 7, border: "1px solid rgba(0,0,0,0.10)", background: "transparent", color: "#6b6b63", fontSize: 13, cursor: "pointer" }}
                >
                  Cancel
                </button>
              </>
            )}
            {deleteState === "deleting" && (
              <span style={{ fontSize: 13, color: "#aaa", fontFamily: "DM Sans, sans-serif" }}>Deleting…</span>
            )}
            {deleteState === "error" && (
              <>
                <span style={{ fontSize: 13, color: "#E24B4A", fontFamily: "DM Sans, sans-serif" }}>{errorMsg}</span>
                <button onClick={(e) => { e.stopPropagation(); setDeleteState("confirming") }} style={{ padding: "7px 14px", borderRadius: 7, border: "1px solid rgba(0,0,0,0.10)", background: "transparent", fontSize: 13, cursor: "pointer" }}>Retry</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}