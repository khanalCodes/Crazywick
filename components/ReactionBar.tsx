"use client"

import { useState } from "react"

export type ReactionType = "bulb" | "thinking" | "love"

export const REACTIONS: {
  type: ReactionType
  emoji: string
  label: string
}[] = [
  { type: "bulb",     emoji: "💡", label: "Insightful" },
  { type: "thinking", emoji: "🤔", label: "Thinking"   },
  { type: "love",     emoji: "❤️", label: "Love this"  },
]

interface ReactionCounts {
  bulb: number
  thinking: number
  love: number
}

interface ReactionBarProps {
  reactions: ReactionCounts
  userReaction?: ReactionType | null
  onReact?: (type: ReactionType) => void
  disabled?: boolean
}

export default function ReactionBar({
  reactions,
  userReaction,
  onReact,
  disabled = false,
}: ReactionBarProps) {
  const [optimistic, setOptimistic] = useState<ReactionType | null>(userReaction ?? null)
  const [counts, setCounts] = useState<ReactionCounts>(reactions)

  function handleReact(type: ReactionType) {
    if (disabled) return

    if (optimistic === type) {
      setOptimistic(null)
      setCounts((prev) => ({ ...prev, [type]: Math.max(0, prev[type] - 1) }))
    } else {
      if (optimistic) {
        setCounts((prev) => ({ ...prev, [optimistic]: Math.max(0, prev[optimistic] - 1) }))
      }
      setOptimistic(type)
      setCounts((prev) => ({ ...prev, [type]: prev[type] + 1 }))
    }

    onReact?.(type)
  }

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
      {REACTIONS.map(({ type, emoji, label }) => {
        const active = optimistic === type
        return (
          <button
            key={type}
            onClick={() => handleReact(type)}
            title={label}
            aria-label={`${label} (${counts[type]})`}
            aria-pressed={active}
            disabled={disabled}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              borderRadius: 99,
              border: active
                ? "1px solid #c3e9d8"
                : "1px solid rgba(0,0,0,0.09)",
              background: active ? "#f0faf6" : "#ffffff",
              cursor: disabled ? "default" : "pointer",
              fontSize: 13,
              fontFamily: "DM Sans, sans-serif",
              fontWeight: active ? 600 : 400,
              color: active ? "#0F6E56" : "#6b6b63",
              transition: "all 0.15s ease",
            }}
          >
            <span style={{ fontSize: 16 }}>{emoji}</span>
            {counts[type] > 0 && (
              <span style={{ fontSize: 13, lineHeight: 1 }}>{counts[type]}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}