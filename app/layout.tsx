import "./globals.css"
export const metadata = {
  metadataBase: new URL("https://crazywick.com"),
  title: { default: "CrazyWick", template: "%s · CrazyWick" },
  description: "Learnings, market writing and predictions, kept on the record.",
  openGraph: { siteName: "CrazyWick", type: "website" },
  twitter: { card: "summary" },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;600&family=Playfair+Display:wght@600;700&display=swap" /></head>
      <body>
        <nav><a href="/" className="logo">CrazyWick</a><div className="links"><a href="/articles">Articles</a></div></nav>
        {children}
        <footer className="footer2">
          <div className="footer-top">
            <div className="footer-brand"><div className="f-logo">CrazyWick</div><p>Independent market analysis and documented predictions — every call stays on the record.</p></div>
            <div className="footer-col"><span className="eyebrow">Explore</span><a href="/articles">Articles</a><a href="/articles?c=PREDICTION">Predictions</a><a href="/#notes">Notes</a></div>
            <div className="footer-col"><span className="eyebrow">Company</span><a href="/#about">About</a><a href="/editorial-policy">Editorial Policy</a><a href="mailto:hello@crazywick.com">Contact</a></div>
            <div className="footer-col"><span className="eyebrow">Legal</span><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a><a href="/disclaimer">Disclaimer</a></div>
          </div>
          <div className="footer-disclaimer"><strong>Educational content only, not financial advice.</strong> Nothing on CrazyWick is a recommendation to buy, sell, or hold. Invest at your own risk. <a href="/disclaimer">Full disclaimer →</a></div>
          <div className="footer-bottom"><span>© 2026 CrazyWick. All rights reserved.</span><span>hello@crazywick.com</span></div>
        </footer>
      </body></html>
  )
}