import { createJournalEntry } from "../actions"

export default function NewJournalPage() {
  return (
    <div style={{ maxWidth: 860 }}>
      <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 26, color: "#1a1a18", marginBottom: 32 }}>
        New Journal Entry
      </h1>
      <form action={createJournalEntry} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <JournalFields />
        <div style={{ display: "flex", gap: 12, paddingTop: 8 }}>
          <button type="submit" style={submitBtn}>Save Entry</button>
          <a href="/admin/journal" style={cancelLink}>Cancel</a>
        </div>
      </form>
    </div>
  )
}

function JournalFields({ entry }: { entry?: any }) {
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={labelStyle}>Asset</label>
          <input name="asset" required defaultValue={entry?.asset} style={inputStyle} placeholder="e.g. BTC, NIFTY, EURUSD" />
        </div>
        <div>
          <label style={labelStyle}>Market</label>
          <select name="market" required style={inputStyle} defaultValue={entry?.market}>
            <option value="">Select market</option>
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
          <select name="direction" required style={inputStyle} defaultValue={entry?.direction}>
            <option value="">Select direction</option>
            <option value="LONG">Long</option>
            <option value="SHORT">Short</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Result</label>
          <select name="result" required style={inputStyle} defaultValue={entry?.result}>
            <option value="">Select result</option>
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
          <input name="entryPrice" required type="number" step="any" defaultValue={entry?.entryPrice} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Exit Price</label>
          <input name="exitPrice" type="number" step="any" defaultValue={entry?.exitPrice ?? ""} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Stop Loss</label>
          <input name="stopLoss" type="number" step="any" defaultValue={entry?.stopLoss ?? ""} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Take Profit</label>
          <input name="takeProfit" type="number" step="any" defaultValue={entry?.takeProfit ?? ""} style={inputStyle} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={labelStyle}>Opened At</label>
          <input name="openedAt" required type="datetime-local" defaultValue={entry?.openedAt ? new Date(entry.openedAt).toISOString().slice(0, 16) : ""} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Visibility</label>
          <select name="visibility" required style={inputStyle} defaultValue={entry?.visibility ?? "PUBLIC"}>
            <option value="PUBLIC">Public</option>
            <option value="PRIVATE">Private</option>
          </select>
        </div>
      </div>

      <div>
        <label style={labelStyle}>Reasoning</label>
        <textarea name="reasoning" rows={3} defaultValue={entry?.reasoning ?? ""} style={textareaStyle} placeholder="Why did you take this trade?" />
      </div>
      <div>
        <label style={labelStyle}>Setup</label>
        <textarea name="setup" rows={2} defaultValue={entry?.setup ?? ""} style={textareaStyle} placeholder="What pattern or setup triggered entry?" />
      </div>
      <div>
        <label style={labelStyle}>Mistakes</label>
        <textarea name="mistakes" rows={2} defaultValue={entry?.mistakes ?? ""} style={textareaStyle} placeholder="Any mistakes made?" />
      </div>
      <div>
        <label style={labelStyle}>Lessons</label>
        <textarea name="lessons" rows={2} defaultValue={entry?.lessons ?? ""} style={textareaStyle} placeholder="What did you learn?" />
      </div>
      <div>
        <label style={labelStyle}>Psychology</label>
        <textarea name="psychology" rows={2} defaultValue={entry?.psychology ?? ""} style={textareaStyle} placeholder="How were you feeling during the trade?" />
      </div>
    </>
  )
}

export { JournalFields }

const labelStyle: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 600, color: "#1a1a18", marginBottom: 6 }
const inputStyle: React.CSSProperties = { width: "100%", padding: "10px 14px", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 8, fontSize: 14, color: "#1a1a18", backgroundColor: "#fff", fontFamily: "DM Sans, sans-serif", boxSizing: "border-box" }
const textareaStyle: React.CSSProperties = { ...inputStyle, resize: "vertical" }
const submitBtn: React.CSSProperties = { backgroundColor: "#1D9E75", color: "#fff", padding: "12px 28px", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 500, cursor: "pointer" }
const cancelLink: React.CSSProperties = { padding: "12px 20px", color: "#6b6b63", fontSize: 14, textDecoration: "none" }