/**
 * ArticleJsonLd.tsx
 * Drop this into your individual article page [slug]/page.tsx
 * It outputs structured data that Google uses for rich results + E-E-A-T signals.
 *
 * Usage:
 *   import ArticleJsonLd from "@/components/ArticleJsonLd"
 *   <ArticleJsonLd article={article} />
 */

interface ArticleJsonLdProps {
  title: string
  description: string
  slug: string
  publishedAt: string      // ISO 8601 e.g. "2026-05-13T17:29:30.853Z"
  updatedAt?: string       // ISO 8601, falls back to publishedAt
  category?: string
  imageUrl?: string        // OG image URL if available
}

export default function ArticleJsonLd({
  title,
  description,
  slug,
  publishedAt,
  updatedAt,
  category,
  imageUrl,
}: ArticleJsonLdProps) {
  const url = `https://crazywick.com/articles/${slug}`

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        "headline": title,
        "description": description,
        "url": url,
        "datePublished": publishedAt,
        "dateModified": updatedAt ?? publishedAt,
        "inLanguage": "en",
        "author": {
          "@type": "Person",
          "@id": "https://crazywick.com/about#author",
          "name": "Manish Khanal",
          "url": "https://crazywick.com/about",
          "jobTitle": "Financial Analyst & Founder",
          "worksFor": {
            "@type": "Organization",
            "name": "CrazyWick",
            "url": "https://crazywick.com",
          },
          "description": "Self-taught financial researcher and writer based in Kathmandu, Nepal. Founder of CrazyWick, a global financial intelligence platform.",
          "knowsAbout": [
            "Macroeconomics",
            "Global Financial Markets",
            "Geopolitical Risk Analysis",
            "Cryptocurrency",
            "Technical Analysis",
          ],
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://crazywick.com#organization",
          "name": "CrazyWick",
          "url": "https://crazywick.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://crazywick.com/android-chrome-512x512.png",
            "width": 512,
            "height": 512,
          },
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": url,
        },
        ...(imageUrl && {
          "image": {
            "@type": "ImageObject",
            "url": imageUrl,
            "width": 1200,
            "height": 630,
          },
        }),
        ...(category && {
          "articleSection": category,
        }),
        "isAccessibleForFree": true,
        "isFamilyFriendly": true,
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://crazywick.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Articles",
            "item": "https://crazywick.com/articles",
          },
          ...(category
            ? [
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": category,
                  "item": `https://crazywick.com/articles/category/${encodeURIComponent(category.toLowerCase())}`,
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": title,
                  "item": url,
                },
              ]
            : [
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": title,
                  "item": url,
                },
              ]),
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
