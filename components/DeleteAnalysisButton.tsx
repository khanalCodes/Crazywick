"use client"

/**
 * components/admin/DeleteAnalysisButton.tsx
 *
 * Drop this into your admin analysis list/detail page.
 * It shows a trash icon button → confirmation → calls DELETE API → redirects.
 *
 * Usage:
 *   <DeleteAnalysisButton analysisId={analysis.id} onDeleted={() => router.push("/admin/analysis")} />
 */

import { useState } from "react"
import { useRouter } from "next/navigation"

interface DeleteAnalysisButtonProps {
  analysisId: string
  redirectTo?: string   // where to go after delete. defaults to /admin/analysis
  onDeleted?: () => void
}

export default function DeleteAnalysisButton({
  analysisId,
  redirectTo = "/admin/analysis",
  onDeleted,
}: DeleteAnalysisButtonProps) {
  const router = useRouter()
  const [state, setState] = useState<"idle" | "confirming" | "deleting" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  async function handleDelete() {
    setState("deleting")
    try {
      const res = await fetch(`/api/admin/analysis/${analysisId}`, {
        method: "DELETE",
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? `Delete failed (${res.status})`)
      }

      onDeleted?.()
      router.push(redirectTo)
      router.refresh()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Delete failed. Try again."
      setErrorMsg(message)
      setState("error")
    }
  }

  if (state === "confirming") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          fontFamily: "DM Sans, sans-serif",
          fontSize: 13,
          color: "#6b6b63",
        }}>
          Delete this analysis?
        </span>
        <button
          onClick={handleDelete}
          style={{
            padding: "6px 14px",
            backgroundColor: "#E24B4A",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 600,
            fontFamily: "DM Sans, sans-serif",
            cursor: "pointer",
          }}
        >
          Yes, delete
        </button>
        <button
          onClick={() => setState("idle")}
          style={{
            padding: "6px 14px",
            backgroundColor: "transparent",
            color: "#6b6b63",
            border: "1px solid rgba(0,0,0,0.10)",
            borderRadius: 6,
            fontSize: 13,
            fontFamily: "DM Sans, sans-serif",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    )
  }

  if (state === "deleting") {
    return (
      <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, color: "#aaa9a0" }}>
        Deleting…
      </span>
    )
  }

  if (state === "error") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, color: "#E24B4A" }}>
          {errorMsg}
        </span>
        <button
          onClick={() => setState("confirming")}
          style={{
            padding: "6px 14px",
            backgroundColor: "transparent",
            color: "#6b6b63",
            border: "1px solid rgba(0,0,0,0.10)",
            borderRadius: 6,
            fontSize: 13,
            fontFamily: "DM Sans, sans-serif",
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      </div>
    )
  }

  // idle state — the normal delete button
  return (
    <button
      onClick={() => setState("confirming")}
      title="Delete analysis"
      aria-label="Delete this analysis post"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 14px",
        backgroundColor: "transparent",
        color: "#E24B4A",
        border: "1px solid rgba(226,75,74,0.25)",
        borderRadius: 6,
        fontSize: 13,
        fontWeight: 500,
        fontFamily: "DM Sans, sans-serif",
        cursor: "pointer",
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6M14 11v6" />
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      </svg>
      Delete
    </button>
  )
}
