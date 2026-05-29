/**
 * lib/meta.ts
 * Utilities for generating clean SEO metadata.
 *
 * Usage in any page or generateMetadata():
 *   import { truncateDescription, buildArticleMeta } from "@/lib/meta"
 */

/**
 * Truncates a string to a clean 160-character meta description.
 * Cuts at the last word boundary before the limit and appends "…"
 */
export function truncateDescription(text: string, maxLength = 160): string {
  if (!text) return ""

  // Strip markdown, HTML tags, and excess whitespace
  const clean = text
    .replace(/<[^>]+>/g, "")           // strip HTML tags
    .replace(/#{1,6}\s/g, "")          // strip markdown headings
    .replace(/\*{1,2}([^*]+)\*{1,2}/g, "$1") // strip bold/italic
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")  // strip markdown links
    .replace(/\n+/g, " ")              // collapse newlines
    .replace(/\s+/g, " ")             // collapse spaces
    .trim()

  if (clean.length <= maxLength) return clean

  // Cut at last word boundary
  const truncated = clean.slice(0, maxLength)
  const lastSpace = truncated.lastIndexOf(" ")
  return (lastSpace > 120 ? truncated.slice(0, lastSpace) : truncated) + "…"
}

/**
 * Builds a complete Next.js Metadata object for an article page.
 * Fixes the current issue of using the same OG tags across all pages.
 */
export function buildArticleMeta({
  title,
  body,
  description,
  slug,
  publishedAt,
  imageUrl,
  category,
}: {
  title: string
  body?: string         // raw article body — used if description not set
  description?: string  // explicit description from DB; preferred
  slug: string
  publishedAt?: string
  imageUrl?: string
  category?: string
}) {
  const desc = description
    ? truncateDescription(description)
    : body
    ? truncateDescription(body)
    : truncateDescription(title)

  const url = `https://crazywick.com/articles/${slug}`
  const siteName = "CrazyWick"
  const fullTitle = `${title} — CrazyWick`

  return {
    title: fullTitle,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: title,
      description: desc,
      url,
      siteName,
      type: "article" as const,
      publishedTime: publishedAt,
      authors: ["Manish Khanal"],
      section: category,
      ...(imageUrl && {
        images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      }),
    },
    twitter: {
      card: "summary_large_image" as const,
      title: title,
      description: desc,
      ...(imageUrl && { images: [imageUrl] }),
    },
  }
}

/**
 * Builds metadata for a static page (about, predictions, etc.)
 * Fixes the current issue of all pages sharing homepage OG tags.
 */
export function buildPageMeta({
  title,
  description,
  path,
  imageUrl,
}: {
  title: string
  description: string
  path: string          // e.g. "/about" or "/predictions"
  imageUrl?: string
}) {
  const url = `https://crazywick.com${path}`
  const siteName = "CrazyWick"

  return {
    title: `${title} — CrazyWick`,
    description: truncateDescription(description),
    alternates: { canonical: url },
    openGraph: {
      title,
      description: truncateDescription(description),
      url,
      siteName,
      type: "website" as const,
      ...(imageUrl && {
        images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      }),
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description: truncateDescription(description),
    },
  }
}
