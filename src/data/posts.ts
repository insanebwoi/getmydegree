/**
 * Blog index, built from the markdown files in `src/content/posts`.
 *
 * Frontmatter is collected eagerly   it is small and every listing needs it.
 * Article bodies are separate chunks, fetched only for the post being read, so
 * the main bundle stays the same size whether there are four posts or four
 * hundred. During prerendering `postBodies.ssr.ts` seeds every body, because
 * the static HTML must contain the full article.
 */

import { imageSrc } from './images'
import { isPublished, releaseIso, scheduleFor } from './postSchedule'

const metaModules = import.meta.glob('../content/posts/*.md', {
  eager: true,
  query: '?meta',
  import: 'meta',
}) as Record<string, PostMeta>

/** An article body: its HTML, and the FAQs drawn from its headings. */
export type Body = { html: string; faqs: FAQItem[] }

const bodyModules = import.meta.glob('../content/posts/*.md') as Record<string, () => Promise<Body>>

export type FAQItem = {
  question: string
  answer: string
}

type PostMeta = {
  title: string
  /** Optional shorter title for the <title> tag, where the headline runs long. */
  seoTitle?: string
  excerpt: string
  /** Optional search snippet, when the excerpt is too short or long for one. */
  description?: string
  category: string
  date: string
  /** Set in frontmatter when an article is revised; drives dateModified. */
  updated?: string
  author: string
  cover?: string
  readingMinutes: number
  keywords?: string
  wordCount?: number
}

export type Post = PostMeta & {
  slug: string
  cover: string
  coverAlt?: string
  /** Full ISO release instant. `date` stays a plain day, for display and for
   *  sorting; this is what metadata should carry. */
  publishedAt: string
}

const slugOf = (path: string) => path.replace(/^.*\/(.+)\.md(\?.*)?$/, '$1')

const defaultAltMap: Record<string, string> = {
  'distance-btech-kerala':
    'Get My Degree cover: is a distance B.Tech valid in Kerala — the AICTE-approved B.Tech for working professionals, with evening and weekend classes and lateral entry for diploma holders',
  'is-a-distance-degree-valid-for-government-jobs':
    'Checking the validity and recognition of UGC approved distance education degrees for government jobs, SSC and UPSC in India — GetMyDegree verification guide',
  'credit-transfer-explained':
    'Academic credit transfer and lateral entry for discontinued students completing their UGC recognized university degree',
  'studying-while-working-full-time':
    'Working professional balancing flexible online study schedules, exams, and career commitments',
  'what-a-degree-costs-and-how-emi-works':
    'Breakdown of UGC approved online degree tuition fees, flexible semester payments, and zero-cost EMI financing options',
}

/**
 * Every article, published or not yet. The schedule is authoritative for the
 * date and the cover where it has a row, so moving a post is one edit in
 * `postSchedule.ts` rather than two in two files.
 */
export const allPosts: Post[] = Object.entries(metaModules)
  .map(([path, meta]) => {
    const slug = slugOf(path)
    const row = scheduleFor(slug)
    // A cover is the scheduled one, else whatever file exists at
    // public/images/blog/<slug>.*, else the placeholder.
    return {
      ...meta,
      slug,
      date: row?.date ?? meta.date,
      // A cover we host goes through the image manifest, which versions its URL.
      cover: row?.image?.startsWith('/images/')
        ? imageSrc(row.image.replace(/^.*\//, '').replace(/\.[^.]+$/, ''), row.image)
        : (row?.image ?? imageSrc(slug, meta.cover ?? `/images/blog/${slug}.svg`)),
      coverAlt: row?.alt ?? defaultAltMap[slug] ?? meta.title,
      publishedAt: row ? releaseIso(row.date) : new Date(meta.date).toISOString(),
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

/** The articles that are live at `now`, newest first. */
export function publishedPosts(now: number = Date.now()): Post[] {
  return allPosts.filter((post) => isPublished(post.slug, now))
}

/**
 * Live at the moment this module was evaluated.
 *
 * That is the right list for prerendering, the sitemap and per-page metadata,
 * all of which are produced by a build and describe that build. Anything
 * rendered in a browser should call `publishedPosts()` instead, so a visitor
 * with the tab open at 8am sees the new article without a deploy.
 */
export const posts: Post[] = publishedPosts()

/** Newest first. */
export const postsByDate = posts

export const categories = [...new Set(allPosts.map((p) => p.category))].sort()

/** Where a topic's articles are listed. An address on /blog itself, not a
 *  `?category=` variant, which robots.txt keeps search engines out of. */
export const categoryId = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** Looks through every article, including ones not yet released: a caller that
 *  cares about the difference asks `isPublished` itself. */
export function getPost(slug: string) {
  return allPosts.find((p) => p.slug === slug)
}

export { isPublished } from './postSchedule'

/** Same category first, then most recent. */
export function relatedPosts(slug: string, count = 3, now: number = Date.now()) {
  const live = publishedPosts(now)
  const post = getPost(slug)
  if (!post) return live.slice(0, count)
  // Start from the post's own position and wrap around, rather than always
  // taking the newest few: otherwise every article links to the same handful
  // and older ones get no internal links at all.
  const after = (list: Post[]) => {
    const i = list.findIndex((p) => p.slug === slug)
    return [...list.slice(i + 1), ...list.slice(0, Math.max(i, 0))].filter((p) => p.slug !== slug)
  }
  const sameTopic = after(live.filter((p) => p.category === post.category))
  const rest = after(live).filter((p) => p.category !== post.category)
  return [...sameTopic, ...rest].slice(0, count)
}

const bodyCache = new Map<string, Body>()

/** Server-side seeding, called once by `postBodies.ssr.ts` during prerender. */
export function seedBodies(bodies: Record<string, Body>) {
  for (const [slug, body] of Object.entries(bodies)) bodyCache.set(slug, body)
}

/** Synchronous body   populated during prerender, and after `loadBody` runs. */
export function getBody(slug: string): string | undefined {
  return bodyCache.get(slug)?.html
}

/**
 * The article's FAQs, once its body has loaded. They ship with the body rather
 * than the listing metadata, so no page downloads FAQ text for articles it is
 * not showing.
 */
export function getFaqs(slug: string): FAQItem[] {
  return bodyCache.get(slug)?.faqs ?? []
}

/** Fetches one article's chunk and caches it. */
export async function loadBody(slug: string): Promise<string | undefined> {
  const cached = bodyCache.get(slug)
  if (cached) return cached.html
  const load = bodyModules[`../content/posts/${slug}.md`]
  if (!load) return undefined
  const { html, faqs } = await load()
  bodyCache.set(slug, { html, faqs })
  return html
}

/**
 * Article bodies link to each other, and a link can point at an article that is
 * scheduled but not yet out. Those links are written as plain text until their
 * target is live, so a reader never lands on a 404; the daily rebuild turns them
 * back into links on the morning the target publishes.
 */
export function withLiveLinks(html: string, now: number = Date.now()): string {
  return html.replace(/<a href="\/blog\/([^"#?]+)"[^>]*>([\s\S]*?)<\/a>/g, (link, slug: string, text: string) =>
    getPost(slug) && !isPublished(slug, now) ? text : link,
  )
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** Posts per page on the listing. */
export const PAGE_SIZE = 9
