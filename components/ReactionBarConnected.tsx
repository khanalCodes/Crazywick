"use client"

import { useEffect, useState, useCallback } from "react"
import ReactionBar, { ReactionType } from "@/components/ReactionBar"

interface Props {
  articleId?: string
  predictionId?: string
  analysisId?: string
}

export default function ReactionBarConnected({ articleId, predictionId, analysisId }: Props) {
  const [reactions, setReactions] = useState({ bulb: 0, thinking: 0, love: 0 })
  const [userReaction, setUserReaction] = useState<ReactionType | null>(null)
  const [loading, setLoading] = useState(true)

  const buildQuery = () => {
    if (articleId) return `articleId=${articleId}`
    if (predictionId) return `predictionId=${predictionId}`
    return `analysisId=${analysisId}`
  }

  useEffect(() => {
    fetch(`/api/reactions?${buildQuery()}`)
      .then((r) => r.json())
      .then((data) => {
        setReactions({
          bulb:     (data.counts?.BULB     ?? 0),
          thinking: (data.counts?.THINKING ?? 0),
          love:     (data.counts?.LOVE     ?? 0),
        })
        const mine = data.userReactions?.[0]
        if (mine === "BULB")     setUserReaction("bulb")
        if (mine === "THINKING") setUserReaction("thinking")
        if (mine === "LOVE")     setUserReaction("love")
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [articleId, predictionId, analysisId])

  const handleReact = useCallback(async (type: ReactionType) => {
    const dbType = type.toUpperCase()
    await fetch("/api/reactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: dbType,
        ...(articleId    ? { articleId }    : {}),
        ...(predictionId ? { predictionId } : {}),
        ...(analysisId   ? { analysisId }   : {}),
      }),
    })
  }, [articleId, predictionId, analysisId])

  if (loading) return null

  return (
    <ReactionBar
      reactions={reactions}
      userReaction={userReaction}
      onReact={handleReact}
    />
  )
}
