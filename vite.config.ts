import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { extname, join, basename } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import matter from 'gray-matter'
import { marked } from 'marked'

/**
 * Maps an image's base name to whatever file actually exists for it, so a
 * placeholder can be replaced by dropping `hero-1.jpg` into public/images
 * with no code change. Real photography wins over the .svg placeholder.
 */
const FORMAT_PRIORITY = ['.avif', '.webp', '.jpg', '.jpeg', '.png', '.svg']

/**
 * Social scrapers (Facebook, LinkedIn, WhatsApp) render OG images unreliably
 * or not at all when they're WebP/AVIF, so the og:image tag needs a JPEG or
 * PNG file specifically   never the same file the page itself uses.
 */
const OG_FORMAT_PRIORITY = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg']

/** A width variant's base name: `cover.w480` for `cover.w480.webp`. */
const VARIANT = /\.w(\d+)$/

function scanImages(
  dir: string,
  urlPrefix: string,
  out: Record<string, string>,
  formatPriority: string[] = FORMAT_PRIORITY,
) {
  let entries: import('node:fs').Dirent[]
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (entry.name === 'gallery') continue
      scanImages(join(dir, entry.name), `${urlPrefix}/${entry.name}`, out, formatPriority)
      continue
    }
    const ext = extname(entry.name).toLowerCase()
    const rank = formatPriority.indexOf(ext)
    if (rank === -1) continue
    const name = basename(entry.name, ext)
    // `cover.w480.webp` is a smaller copy of `cover`, not an image of its own;
    // it reaches the page through `imageVariants` instead.
    if (VARIANT.test(name)) continue
    const existing = out[name]
    if (existing && formatPriority.indexOf(extname(existing).toLowerCase()) <= rank) continue
    out[name] = `${urlPrefix}/${entry.name}`
  }
}

/**
 * Everything in public/images/gallery, in filename order. Drop a picture in
 * and it joins the gallery — no code change, and the dev server reloads.
 *
 * One entry per picture: a photograph left beside its own .webp would
 * otherwise appear twice, once in each format. Names are encoded, since a
 * filename may contain spaces.
 */
type GalleryImage = { src: string; width: number; height: number }

function scanGallery(dir: string): GalleryImage[] {
  let entries: string[]
  try {
    entries = readdirSync(dir)
  } catch {
    return []
  }
  const best = new Map<string, string>()
  for (const entry of entries) {
    const ext = extname(entry).toLowerCase()
    const rank = FORMAT_PRIORITY.indexOf(ext)
    if (rank === -1) continue
    const name = basename(entry, extname(entry))
    if (VARIANT.test(name)) continue
    const held = best.get(name)
    if (held && FORMAT_PRIORITY.indexOf(extname(held).toLowerCase()) <= rank) continue
    best.set(name, entry)
  }
  return [...best.entries()]
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, file]) => {
      const size = imageSize(join(dir, file))
      return {
        src: `/images/gallery/${encodeURIComponent(file)}`,
        width: size?.width ?? 1200,
        height: size?.height ?? 800,
      }
    })
}

/**
 * Intrinsic pixel size straight from the file header   WebP (VP8/VP8L/VP8X),
 * PNG and JPEG. Avoids a dependency for what is a few bytes of parsing, and
 * lets every gallery tile ship width/height so nothing shifts on load.
 */
function imageSize(file: string): { width: number; height: number } | undefined {
  let buf: Buffer
  try {
    buf = readFileSync(file)
  } catch {
    return undefined
  }
  if (buf.length < 32) return undefined

  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16)
    if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff }
    if (chunk === 'VP8L') {
      const bits = buf.readUInt32LE(21)
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }
    }
    if (chunk === 'VP8X')
      return {
        width: (buf.readUIntLE(24, 3) & 0xffffff) + 1,
        height: (buf.readUIntLE(27, 3) & 0xffffff) + 1,
      }
  }
  if (buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
  if (buf.readUInt16BE(0) === 0xffd8) {
    let off = 2
    while (off + 9 < buf.length) {
      if (buf[off] !== 0xff) { off++; continue }
      const marker = buf[off + 1]
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
        return { height: buf.readUInt16BE(off + 5), width: buf.readUInt16BE(off + 7) }
      off += 2 + buf.readUInt16BE(off + 2)
    }
  }
  return undefined
}

type OgImage = { src: string; width: number; height: number }

/**
 * Appends a short hash of the file's bytes, `?v=1a2b3c4d`. The server tells
 * browsers to keep images for 30 days without asking again, so a cover
 * replaced under the same name would otherwise stay stale for a month, in
 * browsers and in WhatsApp and Facebook previews alike. A new file is a new
 * hash, which is a new URL.
 */
function versioned(src: string) {
  try {
    const bytes = readFileSync(join(process.cwd(), 'public', src.replace(/^\//, '')))
    return `${src}?v=${createHash('sha1').update(bytes).digest('hex').slice(0, 8)}`
  } catch {
    return src
  }
}

/**
 * Every image that has smaller copies beside it, keyed by the full-size file's
 * URL path, listing each copy (and the full size itself) with its pixel width.
 * `Photo` turns this into a srcset, so a blog card or a phone downloads the
 * 480 or 960 wide copy instead of the 1600 wide original.
 */
type Variant = { src: string; width: number }

function scanVariants(dir: string, urlPrefix: string, out: Record<string, Variant[]>) {
  let entries: import('node:fs').Dirent[]
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      scanVariants(join(dir, entry.name), `${urlPrefix}/${entry.name}`, out)
      continue
    }
    const match = entry.name.match(/^(.+)\.w(\d+)\.webp$/)
    if (!match) continue
    const full = `${urlPrefix}/${match[1]}.webp`
    const list = (out[full] ??= [])
    list.push({ src: versioned(`${urlPrefix}/${entry.name}`), width: Number(match[2]) })
  }
  // The full-size file joins its own list, at its real width.
  for (const [full, list] of Object.entries(out)) {
    if (list.some((v) => v.src.split('?')[0] === full)) continue
    const size = imageSize(join(process.cwd(), 'public', full.replace(/^\//, '')))
    if (size) list.push({ src: versioned(full), width: size.width })
    list.sort((a, b) => a.width - b.width)
  }
}

function imageManifest(): Plugin {
  const virtualId = 'virtual:image-manifest'
  const resolvedId = '\0' + virtualId
  const imagesDir = join(process.cwd(), 'public/images')
  const build = () => {
    const manifest: Record<string, string> = {}
    scanImages(imagesDir, '/images', manifest)
    for (const name of Object.keys(manifest)) manifest[name] = versioned(manifest[name])
    return manifest
  }
  const buildOgManifest = () => {
    const paths: Record<string, string> = {}
    scanImages(imagesDir, '/images', paths, OG_FORMAT_PRIORITY)
    const manifest: Record<string, OgImage> = {}
    for (const [name, src] of Object.entries(paths)) {
      const size = imageSize(join(process.cwd(), 'public', src.replace(/^\//, '')))
      if (size) manifest[name] = { src: versioned(src), ...size }
    }
    return manifest
  }
  const buildVariants = () => {
    const variants: Record<string, Variant[]> = {}
    scanVariants(imagesDir, '/images', variants)
    return variants
  }
  return {
    name: 'image-manifest',
    resolveId: (id) => (id === virtualId ? resolvedId : undefined),
    load: (id) =>
      id === resolvedId
        ? `export const imageManifest = ${JSON.stringify(build())};\n` +
          `export const ogImageManifest = ${JSON.stringify(buildOgManifest())};\n` +
          `export const galleryImages = ${JSON.stringify(scanGallery(join(process.cwd(), 'public/images/gallery')))};\n` +
          `export const imageVariants = ${JSON.stringify(buildVariants())};`
        : undefined,
    // Picking up a newly added photograph should not need a restart.
    configureServer(server) {
      server.watcher.add(join(process.cwd(), 'public/images'))
      const reload = (file: string) => {
        if (!file.includes('/public/images/')) return
        const mod = server.moduleGraph.getModuleById(resolvedId)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reload)
      server.watcher.on('unlink', reload)
    },
  }
}

/**
 * Compiles `.md` posts at build time. The markdown parser stays in the build and
 * never reaches the browser.
 *
 * `foo.md?meta` yields only the frontmatter; `foo.md` yields only the compiled
 * body. They must be separate module ids: if one module exported both, a static
 * import of the frontmatter would pull every article body into the main chunk,
 * because Rollup does not split a module that is also imported statically.
 */
/**
 * Markdown to plain text for FAQ answers. A link keeps its words and loses its
 * address: stripping only the brackets left "degree(/blog/lateral-entry-degree)"
 * in the visible FAQ and in the FAQPage markup, and that unbreakable string was
 * wide enough to push the article sideways on a phone.
 */
function plainText(markdown: string) {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_#`[\]>]/g, '')
}

function markdownPosts(): Plugin {
  return {
    name: 'markdown-posts',
    enforce: 'pre',
    async transform(code, id) {
      const [file, query] = id.split('?')
      if (!file.endsWith('.md')) return
      const { data, content } = matter(code)

      if (query === 'meta') {
        const words = content.split(/\s+/).filter(Boolean).length
        // FAQs travel with the article body, not here: this module is in the
        // bundle every page loads, and FAQ text for every article would make
        // it grow with each post published.
        const meta = {
          ...data,
          readingMinutes: Math.max(1, Math.round(words / 200)),
          wordCount: words,
        }
        return { code: `export const meta = ${JSON.stringify(meta)};`, map: null }
      }

      // Extract FAQs from H2 sections for Google Search FAQ Rich Snippets
      const lines = content.split('\n')
      const faqs: { question: string; answer: string }[] = []
      let currentHeading = ''
      let currentAnswer: string[] = []

      for (const line of lines) {
        const trimmed = line.trim()
        if (trimmed.startsWith('## ')) {
          if (currentHeading && currentAnswer.length > 0) {
            const ansText = plainText(currentAnswer.join(' ')).replace(/\s+/g, ' ').trim()
            if (ansText.length > 25) {
              faqs.push({ question: currentHeading, answer: ansText })
            }
          }
          let headingText = trimmed.replace(/^##\s+/, '').trim()
          if (!headingText.endsWith('?') && !headingText.match(/^(what|how|why|is|can|does|where|when|which)/i)) {
            headingText = `${headingText} — ${data.title ?? ''}`.trim()
          } else if (!headingText.endsWith('?')) {
            headingText = `${headingText}?`
          }
          currentHeading = headingText
          currentAnswer = []
        } else if (currentHeading && trimmed && !trimmed.startsWith('#')) {
          if (currentAnswer.length < 3) {
            currentAnswer.push(trimmed)
          }
        }
      }
      if (currentHeading && currentAnswer.length > 0) {
        const ansText = plainText(currentAnswer.join(' ')).replace(/\s+/g, ' ').trim()
        if (ansText.length > 25) {
          faqs.push({ question: currentHeading, answer: ansText })
        }
      }

      const html = await marked.parse(content, { async: true, gfm: true })
      return {
        code: `export const html = ${JSON.stringify(html)};\nexport const faqs = ${JSON.stringify(faqs.slice(0, 6))};`,
        map: null,
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), markdownPosts(), imageManifest()],
  build: {
    // Read by the prerender to preload each page's own chunk, then deleted.
    manifest: !isSsrBuild,
    rolldownOptions: {
      output: {
        // React and the router change only when they are upgraded, so they get
        // their own chunk: the daily article rebuild then leaves that file's
        // hash, and the visitor's cached copy, untouched.
        codeSplitting: isSsrBuild
          ? true
          : {
              groups: [
                {
                  name: 'react',
                  test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
                },
              ],
            },
      },
    },
  },
}))
