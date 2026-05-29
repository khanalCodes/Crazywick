import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import Script from 'next/script'
import TickerTapeWrapper from "@/components/TickerTapeWrapper"
import '../styles/globals.css'
import Navbar from '@/components/Navbar'
import SessionWrapper from '@/components/SessionWrapper'


export const metadata: Metadata = {
  metadataBase: new URL('https://crazywick.com'),
  title: 'CrazyWick — Financial Intelligence',
  description: 'Deep-dive articles, market predictions, and geopolitical analysis from Kathmandu.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  keywords: [
    'CrazyWick', 'Nepal finance', 'NEPSE analysis',
    'stock market predictions', 'crypto insights',
    'global markets', 'geopolitics', 'macro analysis',
  ],
  openGraph: {
    title: 'CrazyWick — Financial Intelligence Platform',
    description: 'Markets, geopolitics, and macro trends before the crowd catches on.',
    url: 'https://crazywick.com',
    siteName: 'CrazyWick',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CrazyWick — Financial Intelligence Platform',
    description: 'Market intelligence, predictions, and geopolitical insights from Kathmandu.',
  },
}

const GA_ID = 'G-JN6TBQ8Y6W'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: '#ffffff', color: '#1a1a18' }}>

        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_ID}', {
              page_path: window.location.pathname,
              send_page_view: true,
            });
          `}
        </Script>

        <SessionWrapper>
          <div aria-hidden="true">
  <TickerTapeWrapper />
          </div>

          <Navbar />
          <main>{children}</main>

          <Footer />
        </SessionWrapper>

      </body>
    </html>
  )
}