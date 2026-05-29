import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Disclaimer — CrazyWick",
  description:
    "CrazyWick financial disclaimer. All content on this platform is for educational and informational purposes only and does not constitute financial advice.",
  alternates: {
    canonical: "https://crazywick.com/disclaimer",
  },
  robots: { index: true, follow: true },
}

const LAST_UPDATED = "May 28, 2026"

export default function DisclaimerPage() {
  return (
    <main style={{ backgroundColor: "#ffffff", color: "#1a1a18" }}>
      <article style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px 96px" }}>

        <div style={{ marginBottom: 48 }}>
          <div style={{
            display: "inline-block",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#1D9E75",
            fontFamily: "DM Sans, sans-serif",
            marginBottom: 16,
            padding: "5px 12px",
            background: "#f0faf6",
            borderRadius: 6,
            border: "1px solid #c3e9d8",
          }}>
            Legal
          </div>
          <h1 style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 700,
            lineHeight: 1.15,
            color: "#1a1a18",
            marginBottom: 16,
          }}>
            Disclaimer
          </h1>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: 14, color: "#6b6b63", margin: 0 }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        {/* Prominent warning box */}
        <div style={{
          background: "#fff8f0",
          border: "1px solid #f5d6a8",
          borderLeft: "4px solid #F5A623",
          borderRadius: 10,
          padding: "20px 24px",
          marginBottom: 40,
          fontFamily: "DM Sans, sans-serif",
          fontSize: 15,
          color: "#333331",
          lineHeight: 1.7,
        }}>
          <strong style={{ color: "#1a1a18", display: "block", marginBottom: 8 }}>
            ⚠ Important — Please Read Before Using This Platform
          </strong>
          CrazyWick does not provide financial advice. All content is for educational and informational
          purposes only. Do not make investment decisions based solely on content published here. Past
          predictions do not guarantee future results. All investing involves risk of loss.
        </div>

        <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 16, lineHeight: 1.85, color: "#333331" }}>

          <Section title="Not Financial Advice">
            <p>
              The content published on CrazyWick — including but not limited to articles, market analyses,
              prediction tracking, trade journals, geopolitical commentary, and live market data — is
              provided strictly for <strong>educational and informational purposes only</strong>.
            </p>
            <p>
              Nothing on this Platform should be construed as:
            </p>
            <ul>
              <li>A recommendation to buy, sell, or hold any security, asset, cryptocurrency, or financial instrument.</li>
              <li>Personalized investment advice tailored to your financial situation.</li>
              <li>A solicitation or offer to buy or sell any financial instrument.</li>
              <li>Legal, tax, or accounting advice.</li>
            </ul>
          </Section>

          <Section title="No Professional Credentials">
            <p>
              CrazyWick is operated by Manish Khanal, an independent researcher and writer based in
              Kathmandu, Nepal. Manish Khanal is <strong>not</strong> a:
            </p>
            <ul>
              <li>Registered investment adviser (RIA) or investment adviser representative.</li>
              <li>Licensed broker-dealer or securities agent.</li>
              <li>Chartered Financial Analyst (CFA), Certified Financial Planner (CFP), or holder of any other regulated financial qualification.</li>
              <li>Member of SEBI, FINRA, FCA, SEC, or any other financial regulatory body.</li>
            </ul>
            <p>
              All analysis and commentary represents the author's independent personal research and
              opinions, formed through self-directed study of publicly available information.
            </p>
          </Section>

          <Section title="Risk Warning">
            <p>
              Investing in financial markets carries a high level of risk and may not be suitable for all
              investors. You should be aware that:
            </p>
            <ul>
              <li>You can lose some or all of your invested capital.</li>
              <li>Past performance and documented predictions are not indicative of future results.</li>
              <li>Leveraged products such as derivatives and cryptocurrencies carry additional risk.</li>
              <li>Market conditions can change rapidly and unpredictably.</li>
              <li>Geopolitical and macroeconomic events can have unforeseen impacts on markets.</li>
            </ul>
            <p>
              Before investing, conduct your own independent research and consider seeking advice from
              a licensed financial adviser authorized in your jurisdiction.
            </p>
          </Section>

          <Section title="Predictions and Track Record">
            <p>
              CrazyWick maintains a public, timestamped record of market and macro predictions. These
              predictions are published with probability scores and direction calls based on the author's
              analysis at the time of publication. You should understand that:
            </p>
            <ul>
              <li>All predictions are the subjective opinion of the author and are not guaranteed to be accurate.</li>
              <li>A high confidence score reflects the author's conviction, not a statistical guarantee of accuracy.</li>
              <li>Documenting a track record is a transparency measure — it is not evidence of superior forecasting ability.</li>
              <li>Even highly accurate past predictions cannot predict future market movements.</li>
            </ul>
          </Section>

          <Section title="Market Data Accuracy">
            <p>
              Live market data displayed on this Platform (tickers, prices) is sourced from the Finnhub
              API and is provided on a delayed or real-time basis depending on the asset. CrazyWick makes
              no representations regarding the accuracy, completeness, or timeliness of this data.
              Do not use live data from this Platform as the sole basis for trading decisions.
            </p>
          </Section>

          <Section title="Affiliate and Conflict of Interest Disclosure">
            <p>
              As of the date of this disclaimer, CrazyWick:
            </p>
            <ul>
              <li>Does <strong>not</strong> run advertisements or accept paid placements.</li>
              <li>Does <strong>not</strong> receive compensation from any company, broker, or financial product for coverage.</li>
              <li>Does <strong>not</strong> use affiliate links in financial content.</li>
              <li>May discuss assets that the author personally holds. When this is material, it will be disclosed within the relevant article.</li>
            </ul>
            <p>
              This disclosure will be updated if our monetization model changes.
            </p>
          </Section>

          <Section title="Limitation of Liability">
            <p>
              To the fullest extent permitted by law, CrazyWick and Manish Khanal expressly disclaim all
              liability for any direct, indirect, incidental, consequential, or punitive damages arising
              from your use of the Platform or reliance on any content published here, including but not
              limited to financial losses from investment decisions.
            </p>
          </Section>

          <Section title="Consult a Professional">
            <p>
              Nothing substitutes for qualified, personalized professional advice. If you are considering
              making investment decisions, we strongly encourage you to consult with a licensed financial
              adviser, tax professional, or legal counsel authorized in your jurisdiction before acting
              on any information you read on this Platform.
            </p>
          </Section>

        </div>

        <div style={{
          marginTop: 48,
          paddingTop: 32,
          borderTop: "1px solid rgba(0,0,0,0.07)",
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          fontFamily: "DM Sans, sans-serif",
          fontSize: 13,
        }}>
          <span style={{ color: "#6b6b63" }}>Related legal pages:</span>
          <Link href="/privacy" style={{ color: "#1D9E75", textDecoration: "none" }}>Privacy Policy</Link>
          <Link href="/terms" style={{ color: "#1D9E75", textDecoration: "none" }}>Terms of Service</Link>
          <Link href="/editorial-policy" style={{ color: "#1D9E75", textDecoration: "none" }}>Editorial Policy</Link>
        </div>

      </article>
    </main>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={{
        fontFamily: "Playfair Display, serif",
        fontSize: 22,
        fontWeight: 700,
        color: "#1a1a18",
        marginBottom: 16,
        marginTop: 0,
      }}>
        {title}
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {children}
      </div>
    </section>
  )
}

