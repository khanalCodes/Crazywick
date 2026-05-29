"use client"
import dynamic from "next/dynamic"

const TickerTape = dynamic(() => import("@/components/TickerTape"), {
  ssr: false,
  loading: () => null,
})

export default function TickerTapeWrapper() {
  return <TickerTape />
}