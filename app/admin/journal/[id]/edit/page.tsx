import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { updateJournalEntry, deleteJournalEntry } from "../../actions"

export default async function EditJournalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const entry = await prisma.journalEntry.findUnique({ where: { id } })
  if (!entry) notFound()

  return (
    <div style={{ maxWidth: 860 }}>
      <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 26, color: "#1a1a18", marginBottom: 32 }}>
        Edit Journal Entry
      </h1>

      <form action={updateJournalEntry} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <input type="hidden" name="id" value={entry.id} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={labelStyle}>Asset</label>
            <input name="asset" required defaultValue={entry.asset} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Market</label>
            <select name="market" required style={inputStyle} defaultValue={entry.market}>
              <option value="CRYPTO">Crypto</option>
              <option value="FOREX">Forex</option>
              <option value="EQUITY">Equity</option>
              <option value="COMMODITY">Commodity</option>
              <option value="INDEX">Index</option>
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={labelStyle}>Direction</label>
            <select name="direction" required style={inputStyle} defaultValue={entry.direction}>
              <option value="LONG">Long</option>
              <option value="SHORT">Short</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Result</label>
            <select name="result" required style={inputStyle} defaultValue={entry.result}>
              <option value="WIN">Win</option>
              <option value="LOSS">Loss</option>
              <option value="OPEN">Open</option>
              <option value="BREAKEVEN">Breakeven</option>
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16 }}>
          <div>
            <label style={labelStyle}>Entry Price</label>
            <input name="entryPrice" required type="number" step="any" defaultValue={Number(entry.entryPrice)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Exit Price</label>
            <input name="exitPrice" type="number" step="any" defaultValue={entry.exitPrice ? Number(entry.exitPrice) : ""} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Stop Loss</label>
            <input name="stopLoss" type="number" step="any" defaultValue={entry.stopLoss ? Number(entry.stopLoss) : ""} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Take Profit</label>
            <input name="takeProfit" type="number" step="any" defaultValue={entry.takeProfit ? Number(entry.takeProfit) : ""} style={inputStyle} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={labelStyle}>Opened At</label>
            <input name="openedAt" required type="datetime-local" defaultValue={new Date(entry.openedAt).toISOString().slice(0, 16)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Visibility</label>
            <select name="visibility" required style={inputStyle} defaultValue={entry.visibility}>
              <option value="PUBLIC">Public</option>
              <option value="PRIVATE">Private</option>
            </select>
          </div>
        </div>

        <div>
          <label style={labelStyle}>Reasoning</label>
          <textarea name="reasoning" rows={3} defaultValue={entry.reasoning ?? ""} style={textareaStyle} />
        </div>
        <div>
          <label style={labelStyle}>Setup</label>
          <textarea name="setup" rows={2} defaultValue={entry.setup ?? ""} style={textareaStyle} />
        </div>
        <div>
          <label style={labelStyle}>Mistakes</label>
          <textarea name="mistakes" rows={2} defaultValue={entry.mistakes ?? ""} style={textareaStyle} />
        </div>
        <div>
          <label style={labelStyle}>Lessons</label>
          <textarea name="lessons" rows={2} defaultValue={entry.lessons ?? ""} style={textareaStyle} />
        </div>
        <div>
          <label style={labelStyle}>Psychology</label>
          <textarea name="psychology" rows={2} defaultValue={entry.psychology ?? ""} style={textareaStyle} />
        </div>

        <div style={{ display: "flex", gap: 12, paddingTop: 8 }}>
          <button type="submit" style={{ backgroundColor: "#1D9E75", color: "#fff", padding: "12px 28px", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 500, cursor: "pointer" }}>
            Update Entry
          </button>
          <a href="/admin/journal" style={{ padding: "12px 20px", color: "#6b6b63", fontSize: 14, textDecoration: "none" }}>
            Cancel
          </a>
        </div>
      </form>

      <div style={{ marginTop: 48, paddingTop: 24, borderTop: "1px solid rgba(0,0,0,0.08)" }}>
        <p style={{ fontSize: 13, color: "#6b6b63", marginBottom: 12, fontFamily: "DM Sans, sans-serif" }}>Danger zone</p>
        <form action={deleteJournalEntry}>
          <input type="hidden" name="id" value={entry.id} />
          <button type="submit" style={{ backgroundColor: "#E24B4A", color: "#fff", padding: "10px 20px", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
            Delete Entry
          </button>
        </form>
      </div>
    </div>
  )
}

const labelStyle: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 600, color: "#1a1a18", marginBottom: 6 }
const inputStyle: React.CSSProperties = { width: "100%", padding: "10px 14px", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 8, fontSize: 14, color: "#1a1a18", backgroundColor: "#fff", fontFamily: "DM Sans, sans-serif", boxSizing: "border-box" }
const textareaStyle: React.CSSProperties = { ...inputStyle, resize: "vertical" }