/**
 * components/Footer.tsx
 *
 * Updated footer with:
 * - All legal pages linked (Privacy, Terms, Disclaimer, Editorial Policy)
 * - Social media placeholders (swap TODO_TWITTER_URL / TODO_LINKEDIN_URL when ready)
 * - Proper prominent disclaimer
 * - Physical location signal for trust checkers
 */

import Link from "next/link"

// ─── SWAP THESE WHEN YOU CREATE THE ACCOUNTS ──────────────────────────────────
const TWITTER_URL = "https://twitter.com/crazywick"   // TODO: update when live
const LINKEDIN_URL = "https://linkedin.com/company/crazywick" // TODO: update when live
const SHOW_SOCIAL = false  // set to TRUE once you've created the accounts
// ──────────────────────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(0,0,0,0.07)",
      backgroundColor: "#f7f6f3",
      fontFamily: "DM Sans, sans-serif",
    }}>

      {/* Main footer grid */}
      <div style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "48px 24px 32px",
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr",
        gap: 40,
      }}>

        {/* Brand column */}
        <div>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{
              fontFamily: "Playfair Display, serif",
              fontSize: 20,
              fontWeight: 700,
              color: "#1a1a18",
              marginBottom: 12,
            }}>
              CrazyWick
            </div>
          </Link>
          <p style={{
            fontSize: 13,
            color: "#6b6b63",
            lineHeight: 1.7,
            margin: "0 0 16px",
            maxWidth: 260,
          }}>
            Global financial intelligence from Kathmandu, Nepal. Independent analysis,
            documented predictions, no agenda.
          </p>
          <p style={{ fontSize: 12, color: "#aaa9a0", margin: "0 0 16px" }}>
            📍 Kathmandu, Bagmati Province, Nepal
          </p>

          {/* Social links — shown only when SHOW_SOCIAL is true */}
          {SHOW_SOCIAL && (
            <div style={{ display: "flex", gap: 12 }}>
              <a
                href={TWITTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CrazyWick on Twitter/X"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: "1px solid rgba(0,0,0,0.10)",
                  background: "#fff",
                  color: "#1a1a18",
                  fontSize: 14,
                  textDecoration: "none",
                }}
              >
                𝕏
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CrazyWick on LinkedIn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: "1px solid rgba(0,0,0,0.10)",
                  background: "#fff",
                  color: "#1a1a18",
                  fontSize: 14,
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                in
              </a>
            </div>
          )}
        </div>

        {/* Explore column */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase", color: "#aaa9a0", marginBottom: 16 }}>
            Explore
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Articles", href: "/articles" },
              { label: "Predictions", href: "/predictions" },
              { label: "Analysis", href: "/analysis" },
              { label: "Journal", href: "/journal" },
              { label: "Geopolitics", href: "/geopolitics" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ fontSize: 13, color: "#6b6b63", textDecoration: "none" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Company column */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase", color: "#aaa9a0", marginBottom: 16 }}>
            Company
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "About", href: "/about" },
              { label: "Editorial Policy", href: "/editorial-policy" },
              { label: "Contact", href: "/about#contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ fontSize: 13, color: "#6b6b63", textDecoration: "none" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Legal column */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase", color: "#aaa9a0", marginBottom: 16 }}>
            Legal
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Disclaimer", href: "/disclaimer" },
              { label: "Editorial Policy", href: "/editorial-policy" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ fontSize: 13, color: "#6b6b63", textDecoration: "none" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

      </div>

      {/* Disclaimer banner */}
      <div style={{
        borderTop: "1px solid rgba(0,0,0,0.06)",
        backgroundColor: "#f0faf6",
      }}>
        <div style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "16px 24px",
        }}>
          <p style={{
            fontSize: 12,
            color: "#6b6b63",
            lineHeight: 1.6,
            margin: 0,
          }}>
            <strong style={{ color: "#1a1a18" }}>Educational content only. Not financial advice.</strong>{" "}
            All articles, analyses, predictions, and commentary on CrazyWick are for informational and
            educational purposes only. Nothing on this platform constitutes investment advice or a
            recommendation to buy, sell, or hold any financial instrument. Past predictions are not
            indicative of future results. All investing involves risk of loss. Always conduct your own
            research and consult a licensed financial adviser before making investment decisions.{" "}
            <Link href="/disclaimer" style={{ color: "#1D9E75", textDecoration: "none" }}>
              Read full disclaimer →
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <p style={{ fontSize: 12, color: "#aaa9a0", margin: 0 }}>
            © {new Date().getFullYear()} CrazyWick. All rights reserved.
          </p>
          <a
            href="mailto:hello@crazywick.com"
            style={{ fontSize: 12, color: "#aaa9a0", textDecoration: "none" }}
          >
            hello@crazywick.com
          </a>
        </div>
      </div>

    </footer>
  )
}
