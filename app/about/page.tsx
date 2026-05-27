import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About — CrazyWick | Global Financial Intelligence",
  description:
    "CrazyWick is a global financial intelligence platform founded by Manish Khanal. We publish macro analysis, market predictions, geopolitical research, and trade journals to help retail investors make smarter decisions.",
  openGraph: {
    title: "About CrazyWick — Global Financial Intelligence",
    description:
      "Founded by Manish Khanal. CrazyWick exists because retail investors deserve better — real analysis, documented predictions, and honest market intelligence.",
    url: "https://crazywick.com/about",
    siteName: "CrazyWick",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About CrazyWick — Global Financial Intelligence",
    description:
      "Real analysis. Documented predictions. Built for retail investors who want to stop losing money and start understanding markets.",
  },
  alternates: {
    canonical: "https://crazywick.com/about",
  },
}

const stats = [
  { value: "9", label: "Research Categories" },
  { value: "100%", label: "Independent Analysis" },
  { value: "0", label: "Conflicts of Interest" },
  { value: "∞", label: "Commitment to Accuracy" },
]

const pillars = [
  {
    icon: "📊",
    title: "Market Analysis",
    desc: "Deep dives into global equities, crypto, commodities, and macro trends — with documented bias and key levels, not just vague opinions.",
  },
  {
    icon: "🌍",
    title: "Geopolitical Intelligence",
    desc: "How wars, sanctions, elections, and policy shifts move capital. The news behind the price action.",
  },
  {
    icon: "🎯",
    title: "Predictions & Track Record",
    desc: "Every prediction is published with a probability score and timestamp. No deleting. No revisionism. The track record speaks for itself.",
  },
  {
    icon: "📓",
    title: "Trade Journal",
    desc: "Raw, transparent documentation of trades — entries, exits, reasoning, and lessons. Real accountability over curated highlight reels.",
  },
  {
    icon: "🏛️",
    title: "Institutional Research",
    desc: "Translating complex institutional-grade research into language retail investors can actually use.",
  },
  {
    icon: "📚",
    title: "Financial Education",
    desc: "Economics, valuation, Fed policy, and macro frameworks — built from first principles so you understand the why, not just the what.",
  },
]

const founderParas = [
  "I'm Manish — 21 years old, CSIT student, self-taught in finance and economics. I didn't come from a trading desk or an Ivy League economics program. I taught myself by reading everything I could find about markets, macro, and geopolitics.",
  "The more I learned, the more I noticed a gap. Retail investors were getting wrecked — not because markets are unfair, but because the information ecosystem around them is broken. Too much noise, too many influencers with hidden incentives, too little honest and structured thinking.",
  "So I built CrazyWick. A platform where every prediction is timestamped and public. Where analysis includes the bias, the key levels, and the invalidation thesis — not just a vague directional call. Where geopolitics is treated as a real market input, not an afterthought.",
  "This is documentation as much as it is publishing. Every piece of research here builds a track record — one that will speak for itself over time.",
]

export default function AboutPage() {
  return (
    <main style={{ backgroundColor: "#ffffff", color: "#1a1a18" }}>

      {/* ── HERO ── */}
      <section style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "80px 24px 72px",
        borderBottom: "1px solid rgba(0,0,0,0.07)",
      }}>
        <div style={{
          display: "inline-block",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#1D9E75",
          fontFamily: "DM Sans, sans-serif",
          marginBottom: 24,
          padding: "5px 12px",
          background: "#f0faf6",
          borderRadius: 6,
          border: "1px solid #c3e9d8",
        }}>
          Global Financial Intelligence
        </div>

        <h1 style={{
          fontFamily: "Playfair Display, serif",
          fontSize: "clamp(36px, 6vw, 58px)",
          fontWeight: 700,
          lineHeight: 1.15,
          color: "#1a1a18",
          marginBottom: 28,
          maxWidth: 720,
        }}>
          Retail investors deserve better than noise.
        </h1>

        <p style={{
          fontFamily: "DM Sans, sans-serif",
          fontSize: 18,
          lineHeight: 1.8,
          color: "#444441",
          maxWidth: 660,
          marginBottom: 0,
        }}>
          Most retail investors lose money not because they lack intelligence — but because
          they lack access to honest, structured financial thinking. CrazyWick exists to
          fix that. Real analysis. Documented predictions. No agenda.
        </p>
      </section>

      {/* ── FOUNDER ── */}
      <section style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "72px 24px",
        borderBottom: "1px solid rgba(0,0,0,0.07)",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: 56,
          alignItems: "start",
        }}>
          {/* Left */}
          <div>
            <div style={{
              width: 88,
              height: 88,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1D9E75, #0F6E56)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 800,
              color: "#fff",
              fontFamily: "Playfair Display, serif",
              marginBottom: 16,
              letterSpacing: "-1px",
            }}>
              MK
            </div>
            <div style={{
              fontFamily: "Playfair Display, serif",
              fontSize: 20,
              fontWeight: 700,
              color: "#1a1a18",
              marginBottom: 4,
            }}>
              Manish Khanal
            </div>
            <div style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: 13,
              color: "#6b6b63",
              marginBottom: 8,
            }}>
              Founder, CrazyWick
            </div>
            <div style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: 12,
              color: "#aaa9a0",
              marginBottom: 20,
            }}>
              🇳🇵 Kathmandu, Nepal
            </div>
            <Link href="/articles" style={{
              display: "inline-block",
              padding: "10px 20px",
              backgroundColor: "#1D9E75",
              color: "#fff",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
              fontFamily: "DM Sans, sans-serif",
            }}>
              Read the Research →
            </Link>
          </div>

          {/* Right */}
          <div>
            <h2 style={{
              fontFamily: "Playfair Display, serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#1a1a18",
              marginBottom: 20,
              lineHeight: 1.3,
            }}>
              Why I built this
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {founderParas.map((para, i) => (
                <p key={i} style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: 15,
                  lineHeight: 1.85,
                  color: "#333331",
                  margin: 0,
                }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{
        background: "#f7f6f3",
        borderTop: "1px solid rgba(0,0,0,0.06)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}>
        <div style={{
          maxWidth: 860,
          margin: "0 auto",
          padding: "56px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
        }}>
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: "Playfair Display, serif",
                fontSize: 36,
                fontWeight: 700,
                color: "#1D9E75",
                marginBottom: 6,
              }}>
                {s.value}
              </div>
              <div style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 12,
                fontWeight: 600,
                color: "#6b6b63",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT WE COVER ── */}
      <section style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "72px 24px",
        borderBottom: "1px solid rgba(0,0,0,0.07)",
      }}>
        <h2 style={{
          fontFamily: "Playfair Display, serif",
          fontSize: 32,
          fontWeight: 700,
          color: "#1a1a18",
          marginBottom: 8,
        }}>
          What we cover
        </h2>
        <p style={{
          fontFamily: "DM Sans, sans-serif",
          fontSize: 15,
          color: "#6b6b63",
          marginBottom: 40,
          lineHeight: 1.7,
        }}>
          Six pillars of financial intelligence — each one designed to make you a sharper investor.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {pillars.map((p) => (
            <div key={p.title} style={{
              background: "#f7f6f3",
              border: "1px solid rgba(0,0,0,0.07)",
              borderRadius: 12,
              padding: "24px 24px",
            }}>
              <div style={{ fontSize: 24, marginBottom: 12 }}>{p.icon}</div>
              <div style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 15,
                fontWeight: 700,
                color: "#1a1a18",
                marginBottom: 8,
              }}>
                {p.title}
              </div>
              <p style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 13,
                lineHeight: 1.75,
                color: "#6b6b63",
                margin: 0,
              }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MISSION STATEMENT ── */}
      <section style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "72px 24px",
        borderBottom: "1px solid rgba(0,0,0,0.07)",
      }}>
        <div style={{
          borderLeft: "3px solid #1D9E75",
          paddingLeft: 28,
        }}>
          <p style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(20px, 3vw, 26px)",
            lineHeight: 1.65,
            color: "#1a1a18",
            margin: 0,
            fontStyle: "italic",
          }}>
            "Most financial media is built around engagement, not accuracy. We're building
            something different — a documented track record of independent global analysis
            that gets better and more credible over time. The goal isn't to go viral.
            The goal is to be right."
          </p>
          <div style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 13,
            color: "#6b6b63",
            marginTop: 20,
            fontWeight: 600,
          }}>
            — Manish Khanal, Founder
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ maxWidth: 860, margin: "0 auto", padding: "72px 24px 96px" }}>
        <div style={{
          background: "linear-gradient(135deg, #f0faf6 0%, #e6f7f1 100%)",
          border: "1px solid #c3e9d8",
          borderRadius: 16,
          padding: "48px 40px",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 32,
          alignItems: "center",
        }}>
          <div>
            <h2 style={{
              fontFamily: "Playfair Display, serif",
              fontSize: 26,
              fontWeight: 700,
              color: "#1a1a18",
              marginBottom: 10,
            }}>
              Start reading the research
            </h2>
            <p style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: 14,
              color: "#444441",
              lineHeight: 1.7,
              margin: 0,
            }}>
              Macro analysis, geopolitical intelligence, market predictions, and trade journals —
              all documented, all timestamped, all free.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, flexShrink: 0 }}>
            <Link href="/articles" style={{
              display: "inline-block",
              padding: "12px 24px",
              backgroundColor: "#1D9E75",
              color: "#fff",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: "none",
              fontFamily: "DM Sans, sans-serif",
              textAlign: "center",
              whiteSpace: "nowrap",
            }}>
              Browse Articles →
            </Link>
            <Link href="/predictions" style={{
              display: "inline-block",
              padding: "12px 24px",
              backgroundColor: "#fff",
              color: "#1D9E75",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: "none",
              fontFamily: "DM Sans, sans-serif",
              border: "1px solid #c3e9d8",
              textAlign: "center",
              whiteSpace: "nowrap",
            }}>
              View Predictions
            </Link>
          </div>
        </div>

        {/* Contact line */}
        <p style={{
          fontFamily: "DM Sans, sans-serif",
          fontSize: 13,
          color: "#aaa9a0",
          textAlign: "center",
          marginTop: 32,
        }}>
          Want to reach out?{" "}
          <a
            href="mailto:hello@crazywick.com"
            style={{ color: "#1D9E75", textDecoration: "none", fontWeight: 600 }}
          >
            hello@crazywick.com
          </a>
        </p>
      </section>

    </main>
  )
}
