import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Editorial Policy — CrazyWick",
  description:
    "CrazyWick's editorial standards, research methodology, correction policy, and content independence principles.",
  alternates: {
    canonical: "https://crazywick.com/editorial-policy",
  },
  robots: { index: true, follow: true },
}

const LAST_UPDATED = "May 28, 2026"

export default function EditorialPolicyPage() {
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
            Transparency
          </div>
          <h1 style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 700,
            lineHeight: 1.15,
            color: "#1a1a18",
            marginBottom: 16,
          }}>
            Editorial Policy
          </h1>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: 14, color: "#6b6b63", margin: 0 }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 16, lineHeight: 1.85, color: "#333331" }}>

          <Section title="Our Mission">
            <p>
              CrazyWick exists to publish honest, independent financial intelligence for retail investors
              who deserve better than noise. Our editorial mission is built on three principles:{" "}
              <strong>accuracy</strong>, <strong>transparency</strong>, and <strong>accountability</strong>.
            </p>
            <p>
              Unlike most financial media — which is built around engagement, sponsored content, and
              page views — CrazyWick measures success by the quality and accuracy of its analysis over
              time. The documented prediction track record is central to this commitment.
            </p>
          </Section>

          <Section title="Author and Independence">
            <p>
              All content on CrazyWick is researched, written, and published by <strong>Manish Khanal</strong>,
              the founder and sole author, unless otherwise explicitly stated. Manish is a self-taught
              researcher in finance, macroeconomics, and geopolitics based in Kathmandu, Nepal.
            </p>
            <p>
              CrazyWick maintains complete editorial independence. No individual, company, advertiser,
              or investor has editorial influence over what is published. As of the current date:
            </p>
            <ul>
              <li>We accept no paid placements, sponsored posts, or native advertising.</li>
              <li>We receive no compensation from financial product providers for coverage.</li>
              <li>We do not use affiliate marketing links in our analysis or recommendations.</li>
              <li>No external party reviews or approves content before publication.</li>
            </ul>
            <p>
              If our business model changes in a way that could affect editorial independence, we will
              disclose it prominently on this page and within affected content.
            </p>
          </Section>

          <Section title="Research Standards">
            <p>
              All published content adheres to the following research standards:
            </p>
            <ul>
              <li>
                <strong>Primary sources first.</strong> Analysis draws primarily from original sources:
                company filings, central bank publications, government reports, official data releases,
                and peer-reviewed research where applicable.
              </li>
              <li>
                <strong>Claims are sourced.</strong> Significant factual claims are supported by
                citations or references to their source. Opinion is clearly distinguished from fact.
              </li>
              <li>
                <strong>Bias is stated.</strong> Predictions and analyses include a declared directional
                bias (bullish/bearish/neutral) and an invalidation thesis — the conditions under which
                the analysis would be wrong.
              </li>
              <li>
                <strong>Limitations are acknowledged.</strong> Where data is incomplete, estimates are
                used, or significant uncertainty exists, this is stated explicitly.
              </li>
              <li>
                <strong>No recycled takes.</strong> Content is original analysis, not a repackaging of
                other outlets' reporting or consensus views.
              </li>
            </ul>
          </Section>

          <Section title="Prediction Standards">
            <p>
              The predictions track record is a core differentiator of CrazyWick. All predictions follow
              these rules without exception:
            </p>
            <ul>
              <li>Every prediction is published with a <strong>timestamp</strong>, <strong>confidence score</strong>, and <strong>target timeframe</strong>.</li>
              <li>Predictions are <strong>never deleted</strong> — wrong calls remain on record permanently.</li>
              <li>Predictions are <strong>never retroactively edited</strong> to change their meaning after the fact.</li>
              <li>Each prediction includes an <strong>invalidation condition</strong>: the specific event or price level that would signal the thesis is wrong.</li>
              <li>Outcomes are documented honestly — partial hits are not claimed as full wins.</li>
            </ul>
          </Section>

          <Section title="Corrections Policy">
            <p>
              We are committed to correcting errors promptly and transparently. If a factual error is
              discovered in a published article or analysis:
            </p>
            <ul>
              <li>The error will be corrected in the article text.</li>
              <li>A correction notice will be appended to the article noting what was changed and when.</li>
              <li>For significant errors that materially affect the analysis, a follow-up article may be published.</li>
              <li>Predictions that were based on incorrect data will be annotated accordingly.</li>
            </ul>
            <p>
              To report an error, contact us at{" "}
              <a href="mailto:hello@crazywick.com" style={{ color: "#1D9E75" }}>hello@crazywick.com</a>{" "}
              with the subject line "Correction Request" and a description of the error.
            </p>
          </Section>

          <Section title="Content Categories and Standards">
            <div>
              <h3 style={{ fontFamily: "DM Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#1a1a18", margin: "16px 0 8px" }}>
                Market Analysis
              </h3>
              <p>
                Must include: asset covered, timeframe, directional bias, key price levels, and
                invalidation thesis. Clearly labeled as analysis, not advice.
              </p>

              <h3 style={{ fontFamily: "DM Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#1a1a18", margin: "16px 0 8px" }}>
                Geopolitical Intelligence
              </h3>
              <p>
                Sourced from verifiable public reporting, official statements, and primary documents.
                Geopolitical analysis discusses implications for capital flows and markets, not political
                advocacy.
              </p>

              <h3 style={{ fontFamily: "DM Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#1a1a18", margin: "16px 0 8px" }}>
                Trade Journal
              </h3>
              <p>
                Personal trade documentation including real entries, exits, and outcomes. Published for
                educational transparency. Not to be construed as trade recommendations.
              </p>

              <h3 style={{ fontFamily: "DM Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#1a1a18", margin: "16px 0 8px" }}>
                Educational Articles
              </h3>
              <p>
                Long-form content explaining financial concepts, economic frameworks, and market
                structures. Based on established economic theory and publicly available data.
              </p>
            </div>
          </Section>

          <Section title="Prohibited Content">
            <p>CrazyWick will never publish:</p>
            <ul>
              <li>Pump-and-dump promotion or coordinated price manipulation content.</li>
              <li>Paid coverage presented as independent analysis.</li>
              <li>Specific buy/sell price recommendations presented as personalized advice.</li>
              <li>Content designed to create fear, uncertainty, or doubt (FUD) for financial gain.</li>
              <li>Fabricated or unverifiable data presented as fact.</li>
            </ul>
          </Section>

          <Section title="Feedback and Contact">
            <p>
              We welcome critical feedback, disagreement, and suggestions for topics to cover. If you
              believe content fails to meet these standards or contains errors, reach out:
            </p>
            <div style={{
              background: "#f7f6f3",
              border: "1px solid rgba(0,0,0,0.07)",
              borderRadius: 10,
              padding: "20px 24px",
              marginTop: 12,
            }}>
              <p style={{ margin: 0 }}>
                Email:{" "}
                <a href="mailto:hello@crazywick.com" style={{ color: "#1D9E75" }}>
                  hello@crazywick.com
                </a>
                <br />
                Subject line: "Editorial Feedback" or "Correction Request"
              </p>
            </div>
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
          <Link href="/disclaimer" style={{ color: "#1D9E75", textDecoration: "none" }}>Disclaimer</Link>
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

