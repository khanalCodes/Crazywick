import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terms of Service — CrazyWick",
  description:
    "CrazyWick's Terms of Service. Read the terms governing your use of the CrazyWick financial intelligence platform.",
  alternates: {
    canonical: "https://crazywick.com/terms",
  },
  robots: { index: true, follow: true },
}

const LAST_UPDATED = "May 28, 2026"
const CONTACT_EMAIL = "hello@crazywick.com"

export default function TermsOfServicePage() {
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
            Terms of Service
          </h1>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: 14, color: "#6b6b63", margin: 0 }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        {/* Key summary box */}
        <div style={{
          background: "#f0faf6",
          border: "1px solid #c3e9d8",
          borderRadius: 10,
          padding: "20px 24px",
          marginBottom: 40,
          fontFamily: "DM Sans, sans-serif",
          fontSize: 14,
          color: "#333331",
          lineHeight: 1.7,
        }}>
          <strong style={{ color: "#1a1a18" }}>Plain-language summary:</strong> CrazyWick publishes
          independent financial commentary for educational purposes only. Nothing on this site is financial
          advice. You use this Platform at your own risk. Do not make investment decisions based solely on
          content published here.
        </div>

        <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 16, lineHeight: 1.85, color: "#333331" }}>

          <Section title="1. Acceptance of Terms">
            <p>
              By accessing or using the CrazyWick website at <strong>crazywick.com</strong> (the
              "Platform"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree
              to these Terms, you must not use the Platform.
            </p>
            <p>
              These Terms constitute a legally binding agreement between you and Manish Khanal, operating
              as CrazyWick, based in Kathmandu, Nepal.
            </p>
          </Section>

          <Section title="2. Description of Service">
            <p>
              CrazyWick is an independent financial intelligence platform that publishes:
            </p>
            <ul>
              <li>Long-form articles on global markets, macroeconomics, and geopolitics.</li>
              <li>Documented market predictions with probability scores and timestamps.</li>
              <li>Chart analysis, trade journal entries, and educational financial content.</li>
              <li>Live market data sourced from third-party financial APIs.</li>
            </ul>
            <p>
              All content is published for <strong>educational and informational purposes only</strong>.
              CrazyWick is not a licensed financial adviser, broker-dealer, or investment manager. We do
              not provide personalized investment advice.
            </p>
          </Section>

          <Section title="3. Not Financial Advice — Critical Disclaimer">
            <p style={{ fontWeight: 700, color: "#1a1a18" }}>
              NOTHING ON THIS PLATFORM CONSTITUTES FINANCIAL, INVESTMENT, LEGAL, OR TAX ADVICE.
            </p>
            <p>
              All articles, predictions, analyses, trade journals, and other content published on CrazyWick
              represent the personal opinions and independent research of the author. These opinions are
              provided for educational and informational purposes only and should not be construed as
              recommendations to buy, sell, or hold any financial instrument.
            </p>
            <p>
              Past predictions, documented track records, or historical analyses do not guarantee future
              results. All investing involves risk, including the possible loss of principal. You should
              conduct your own research and consult a licensed financial adviser before making any
              investment decision.
            </p>
            <p>
              By using this Platform, you acknowledge that CrazyWick, its operator, and contributors bear
              no liability for any financial decisions you make based on content published here.
            </p>
          </Section>

          <Section title="4. User Accounts">
            <p>
              To access certain features (commenting, bookmarking, voting on predictions), you may create
              an account using Google OAuth. You are responsible for:
            </p>
            <ul>
              <li>Maintaining the confidentiality of your account credentials.</li>
              <li>All activity that occurs under your account.</li>
              <li>Notifying us immediately of any unauthorized access at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#1D9E75" }}>{CONTACT_EMAIL}</a>.
              </li>
            </ul>
            <p>
              We reserve the right to suspend or terminate accounts that violate these Terms.
            </p>
          </Section>

          <Section title="5. User-Generated Content">
            <p>
              By submitting comments, reactions, votes, or other content to the Platform, you:
            </p>
            <ul>
              <li>Grant CrazyWick a non-exclusive, royalty-free, worldwide license to display and distribute that content on the Platform.</li>
              <li>Represent that you own or have the right to submit such content.</li>
              <li>Agree not to post content that is defamatory, abusive, illegal, spam, or in violation of any third-party rights.</li>
            </ul>
            <p>
              We reserve the right to remove any user-generated content at our discretion without notice.
            </p>
          </Section>

          <Section title="6. Prohibited Conduct">
            <p>You agree not to:</p>
            <ul>
              <li>Use the Platform for any unlawful purpose or in violation of any applicable law.</li>
              <li>Reproduce, redistribute, or republish content from the Platform without explicit written permission.</li>
              <li>Scrape, crawl, or systematically extract data from the Platform without authorization.</li>
              <li>Attempt to gain unauthorized access to any portion of the Platform or its infrastructure.</li>
              <li>Impersonate CrazyWick, Manish Khanal, or any other person or entity.</li>
              <li>Use the Platform to distribute spam, malware, or phishing content.</li>
              <li>Interfere with or disrupt the Platform's servers, networks, or security measures.</li>
            </ul>
          </Section>

          <Section title="7. Intellectual Property">
            <p>
              All original content published on CrazyWick — including articles, analyses, predictions,
              design, and branding — is the intellectual property of Manish Khanal and CrazyWick, protected
              by applicable copyright laws.
            </p>
            <p>
              You may share links to content and quote brief excerpts (under 100 words) for non-commercial
              commentary or educational purposes, provided you clearly attribute CrazyWick and link back
              to the original page.
            </p>
            <p>
              Any reproduction of full articles, analyses, or substantial portions of content without
              written permission is strictly prohibited.
            </p>
          </Section>

          <Section title="8. Third-Party Content and Links">
            <p>
              The Platform displays live market data sourced from the Finnhub API. This data is provided
              "as-is" and may contain errors or delays. CrazyWick makes no representations regarding the
              accuracy, completeness, or timeliness of this data.
            </p>
            <p>
              Links to third-party websites are provided for reference only. CrazyWick has no control
              over and assumes no responsibility for the content, privacy policies, or practices of any
              third-party sites.
            </p>
          </Section>

          <Section title="9. Limitation of Liability">
            <p>
              To the fullest extent permitted by applicable law, CrazyWick and its operator shall not be
              liable for any:
            </p>
            <ul>
              <li>Financial losses arising from investment decisions made based on Platform content.</li>
              <li>Indirect, incidental, consequential, or punitive damages.</li>
              <li>Loss of data, revenue, profits, or business opportunities.</li>
              <li>Damages resulting from Platform downtime, errors, or inaccuracies in content.</li>
            </ul>
            <p>
              In jurisdictions that do not allow the exclusion of certain warranties or the limitation of
              certain liabilities, our liability is limited to the maximum extent permitted by law.
            </p>
          </Section>

          <Section title="10. Disclaimer of Warranties">
            <p>
              The Platform and all content are provided <strong>"as is"</strong> and{" "}
              <strong>"as available"</strong> without warranties of any kind, either express or implied,
              including but not limited to implied warranties of merchantability, fitness for a particular
              purpose, or non-infringement.
            </p>
            <p>
              CrazyWick does not warrant that the Platform will be uninterrupted, error-free, or free
              of viruses or other harmful components.
            </p>
          </Section>

          <Section title="11. Newsletter and Communications">
            <p>
              By subscribing to our newsletter, you consent to receive periodic emails containing market
              commentary, prediction updates, and new article notifications. You may unsubscribe at any
              time via the unsubscribe link in any email or by contacting us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#1D9E75" }}>{CONTACT_EMAIL}</a>.
            </p>
          </Section>

          <Section title="12. Termination">
            <p>
              We reserve the right to suspend or terminate your access to the Platform at any time, for
              any reason, without notice, including if we believe you have violated these Terms. You may
              also delete your account at any time by contacting us.
            </p>
          </Section>

          <Section title="13. Governing Law">
            <p>
              These Terms are governed by and construed in accordance with the laws of Nepal, without
              regard to its conflict-of-law provisions. Any disputes arising from these Terms or your
              use of the Platform shall be subject to the jurisdiction of courts in Kathmandu, Nepal.
            </p>
            <p>
              If you access the Platform from a jurisdiction with different laws, you are responsible for
              compliance with local laws to the extent applicable.
            </p>
          </Section>

          <Section title="14. Changes to These Terms">
            <p>
              We may update these Terms at any time. Updated Terms will be posted on this page with a
              revised "Last updated" date. Your continued use of the Platform after any changes constitutes
              acceptance of the revised Terms. For material changes, we will provide notice on the Platform.
            </p>
          </Section>

          <Section title="15. Contact">
            <p>
              For questions about these Terms, contact us at:
            </p>
            <div style={{
              background: "#f7f6f3",
              border: "1px solid rgba(0,0,0,0.07)",
              borderRadius: 10,
              padding: "20px 24px",
              marginTop: 12,
            }}>
              <p style={{ margin: 0 }}>
                <strong>CrazyWick</strong><br />
                Operated by: Manish Khanal<br />
                Location: Kathmandu, Nepal<br />
                Email:{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#1D9E75" }}>
                  {CONTACT_EMAIL}
                </a>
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
          <Link href="/disclaimer" style={{ color: "#1D9E75", textDecoration: "none" }}>Disclaimer</Link>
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

