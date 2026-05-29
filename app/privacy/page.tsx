import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy — CrazyWick",
  description:
    "CrazyWick's Privacy Policy. Learn how we collect, use, and protect your personal information when you use our financial intelligence platform.",
  alternates: {
    canonical: "https://crazywick.com/privacy",
  },
  robots: { index: true, follow: true },
}

const LAST_UPDATED = "May 28, 2026"
const EFFECTIVE_DATE = "May 28, 2026"
const CONTACT_EMAIL = "hello@crazywick.com"

export default function PrivacyPolicyPage() {
  return (
    <main style={{ backgroundColor: "#ffffff", color: "#1a1a18" }}>
      <article style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px 96px" }}>

        {/* Header */}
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
            Privacy Policy
          </h1>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: 14, color: "#6b6b63", margin: 0 }}>
            Last updated: {LAST_UPDATED} · Effective: {EFFECTIVE_DATE}
          </p>
        </div>

        <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 16, lineHeight: 1.85, color: "#333331" }}>

          <Section title="1. Introduction">
            <p>
              CrazyWick ("we", "us", or "our") operates the website located at{" "}
              <strong>crazywick.com</strong> (the "Platform"). This Privacy Policy explains what personal
              information we collect, how we use it, and the choices you have in relation to that information.
            </p>
            <p>
              By using the Platform, you agree to the collection and use of information in accordance with
              this policy. If you do not agree, please discontinue use of the Platform.
            </p>
            <p>
              CrazyWick is operated by Manish Khanal, an individual based in Kathmandu, Nepal. We are not
              a registered financial institution, broker, or investment adviser. This Platform publishes
              independent financial commentary and analysis for educational purposes only.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <SubHeading>2.1 Information you provide directly</SubHeading>
            <ul>
              <li><strong>Email address</strong> — when you subscribe to our newsletter or contact us via the contact form.</li>
              <li><strong>Name</strong> — if voluntarily provided through the contact form or account registration.</li>
              <li><strong>Account information</strong> — if you sign in via Google OAuth, we receive your name, email address, and profile picture from Google as authorized by you.</li>
              <li><strong>User-generated content</strong> — comments, reactions, and votes you submit on the Platform.</li>
            </ul>

            <SubHeading>2.2 Information collected automatically</SubHeading>
            <ul>
              <li><strong>Usage data</strong> — pages visited, time spent, referring URLs, browser type, operating system, and device type, collected via Google Analytics 4 (Property ID: G-JN6TBQ8Y6W).</li>
              <li><strong>IP address</strong> — collected automatically by our hosting provider (Vercel) and analytics services for security and geographic analysis.</li>
              <li><strong>Cookies and similar technologies</strong> — Google Analytics sets cookies to distinguish users and sessions. Authentication sessions use secure HTTP-only cookies managed by NextAuth.js.</li>
            </ul>

            <SubHeading>2.3 Information from third parties</SubHeading>
            <ul>
              <li><strong>Google OAuth</strong> — when you sign in with Google, we receive profile data as described in Section 2.1 above. We do not receive your Google password.</li>
              <li><strong>Financial data APIs</strong> — we use the Finnhub API to display live market ticker prices. We do not share your personal data with Finnhub.</li>
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul>
              <li>Deliver and improve the Platform and its content.</li>
              <li>Send you newsletters and updates you have subscribed to.</li>
              <li>Respond to your messages and contact form submissions.</li>
              <li>Authenticate your identity when you sign in.</li>
              <li>Analyze usage patterns to understand what content is most valuable.</li>
              <li>Detect and prevent fraudulent or abusive activity.</li>
              <li>Comply with applicable legal obligations.</li>
            </ul>
            <p>
              We do not sell, rent, or trade your personal information to any third party for their
              marketing purposes. We do not run advertisements on this Platform.
            </p>
          </Section>

          <Section title="4. Legal Basis for Processing (GDPR)">
            <p>
              If you are located in the European Economic Area (EEA) or United Kingdom, our legal basis
              for collecting and using personal information depends on the specific data:
            </p>
            <ul>
              <li><strong>Consent</strong> — for newsletter subscriptions and non-essential cookies (e.g. Google Analytics). You may withdraw consent at any time.</li>
              <li><strong>Contractual necessity</strong> — for processing data needed to provide account functionality.</li>
              <li><strong>Legitimate interests</strong> — for analytics, security, and Platform improvement, where these interests are not overridden by your rights.</li>
              <li><strong>Legal obligation</strong> — where processing is required by applicable law.</li>
            </ul>
          </Section>

          <Section title="5. Cookies">
            <p>We use the following types of cookies:</p>
            <ul>
              <li><strong>Strictly necessary cookies</strong> — session authentication cookies required for the Platform to function. These cannot be disabled.</li>
              <li><strong>Analytics cookies</strong> — Google Analytics 4 cookies (_ga, _gid) that collect anonymized usage data. You may opt out via your browser settings or the{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" style={{ color: "#1D9E75" }}>Google Analytics opt-out browser add-on</a>.
              </li>
            </ul>
            <p>
              You can control cookies through your browser settings. Disabling analytics cookies will not
              affect your ability to use the Platform.
            </p>
          </Section>

          <Section title="6. Data Sharing and Disclosure">
            <p>We share your data only in the following limited circumstances:</p>
            <ul>
              <li><strong>Service providers</strong> — Vercel (hosting and edge functions), Neon (PostgreSQL database), Google (Analytics and OAuth), Finnhub (financial data). Each is bound by their own privacy policies and data processing agreements.</li>
              <li><strong>Legal requirements</strong> — if required by law, court order, or governmental authority.</li>
              <li><strong>Business transfers</strong> — if CrazyWick is acquired or merged, your data may be transferred as part of that transaction. We will notify you before this occurs.</li>
            </ul>
            <p>We do not share your data with any other third party without your explicit consent.</p>
          </Section>

          <Section title="7. Data Retention">
            <p>
              We retain your personal data for as long as necessary to provide the Platform and fulfil
              the purposes described in this policy:
            </p>
            <ul>
              <li><strong>Account data</strong> — retained while your account is active. You may request deletion at any time.</li>
              <li><strong>Newsletter subscriptions</strong> — retained until you unsubscribe.</li>
              <li><strong>Contact form messages</strong> — retained for up to 12 months for correspondence records.</li>
              <li><strong>Analytics data</strong> — retained for 14 months in Google Analytics (the default retention period).</li>
            </ul>
          </Section>

          <Section title="8. Your Rights">
            <p>Depending on your jurisdiction, you may have the right to:</p>
            <ul>
              <li><strong>Access</strong> — request a copy of the personal data we hold about you.</li>
              <li><strong>Rectification</strong> — request correction of inaccurate data.</li>
              <li><strong>Erasure</strong> — request deletion of your personal data ("right to be forgotten").</li>
              <li><strong>Restriction</strong> — request that we restrict processing of your data.</li>
              <li><strong>Portability</strong> — request your data in a structured, machine-readable format.</li>
              <li><strong>Objection</strong> — object to processing based on legitimate interests.</li>
              <li><strong>Withdraw consent</strong> — withdraw consent for newsletter subscriptions at any time via the unsubscribe link in any email.</li>
            </ul>
            <p>
              To exercise any of these rights, contact us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#1D9E75" }}>{CONTACT_EMAIL}</a>. We will
              respond within 30 days.
            </p>
          </Section>

          <Section title="9. Data Security">
            <p>
              We implement reasonable technical and organizational measures to protect your personal data
              against unauthorized access, loss, or alteration. These include:
            </p>
            <ul>
              <li>HTTPS encryption for all data transmitted to and from the Platform.</li>
              <li>HTTP-only, secure authentication session cookies.</li>
              <li>Database access restricted to authenticated server-side processes only.</li>
              <li>No storage of payment card data (we do not currently process payments).</li>
            </ul>
            <p>
              No system is perfectly secure. If you believe your data has been compromised, contact us
              immediately at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#1D9E75" }}>{CONTACT_EMAIL}</a>.
            </p>
          </Section>

          <Section title="10. Children's Privacy">
            <p>
              CrazyWick is not directed at children under the age of 13. We do not knowingly collect
              personal data from children under 13. If we become aware that we have collected such data,
              we will delete it immediately.
            </p>
          </Section>

          <Section title="11. International Data Transfers">
            <p>
              CrazyWick is operated from Nepal. Our service providers — including Vercel, Neon, and Google
              — may process your data in the United States or other jurisdictions. By using the Platform,
              you consent to the transfer of your data to these jurisdictions, which may have different
              data protection laws than your country of residence.
            </p>
          </Section>

          <Section title="12. Third-Party Links">
            <p>
              The Platform may contain links to third-party websites. We are not responsible for the
              privacy practices of those sites and encourage you to review their privacy policies.
            </p>
          </Section>

          <Section title="13. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. When we do, we will update the
              "Last updated" date at the top of this page. Continued use of the Platform after any changes
              constitutes acceptance of the revised policy. For material changes, we will provide
              prominent notice on the Platform.
            </p>
          </Section>

          <Section title="14. Contact Us">
            <p>
              For any questions, requests, or concerns regarding this Privacy Policy, please contact:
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

        {/* Legal nav */}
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
          <Link href="/terms" style={{ color: "#1D9E75", textDecoration: "none" }}>Terms of Service</Link>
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

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{
      fontFamily: "DM Sans, sans-serif",
      fontSize: 15,
      fontWeight: 700,
      color: "#1a1a18",
      margin: "16px 0 8px",
    }}>
      {children}
    </h3>
  )
}


// rebuild
