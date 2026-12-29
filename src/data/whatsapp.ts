import { site } from './site'

/** The main line. Each branch also has its own number, in `centers`. */
export const WHATSAPP_NUMBER = '919074411277'

/** The studio that built the site. Its own number, not the counselling line. */
const DEVELOPER_NUMBER = '919544464144'

export const developerHref = `https://wa.me/${DEVELOPER_NUMBER}?text=${encodeURIComponent(
  'Hi Delogen, I found you through the GetMyDegree website and would like to talk about a project.',
)}`

/**
 * Message templates.
 *
 * No box-drawing rules and no decorative emoji. A line of eighteen `━`
 * characters costs 162 characters once percent-encoded, so two of them took
 * 324 of the 690 characters a filled-in enquiry used   nearly half the URL
 * spent on separators. Long `wa.me` links get truncated by some clients, and
 * the rules arrive as mojibake wherever the font lacks the glyph.
 *
 * WhatsApp's own markup does the same job: `*bold*` for the heading, blank
 * lines for structure. Labels stay plain so the text is readable even where
 * formatting is stripped.
 */
/**
 * A `wa.me` link carries text and nothing else   there is no parameter for an
 * attachment, and no web API that can put a file into someone's draft. What
 * does travel is a link: WhatsApp fetches the page's Open Graph image and
 * renders a preview card above the message, which is the picture the reader
 * actually sees. So the trailing URL is the attachment, and `link` points it
 * at the page the enquiry is about.
 */
function compose(heading: string, rows: (string | null)[], link: string = site.url) {
  const body = rows.filter(Boolean).join('\n')
  return `*${heading}*\n\n${body}\n\n${link}`
}

/** Opens a chat with the main line, or with one branch when its number is given. */
export function href(message: string, number: string = WHATSAPP_NUMBER) {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}

/**
 * The same link with no number on it.
 *
 * `wa.me/<number>` opens a chat with that number   which is what every other
 * link here wants, and exactly wrong for a reader forwarding an article: it
 * would send the piece back to us instead of to their friend. Omitting the
 * number opens their own contact list and lets them choose.
 */
export function shareHref(message: string) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}

/**
 * A reader forwarding an article to someone else.
 *
 * Same shape as every other message here: a bold heading, a short body, and
 * the link last so WhatsApp fetches the article's own Open Graph image and
 * renders a preview card beneath the text. The closing line is what makes the
 * forward useful to us   the recipient learns who wrote it and what we do,
 * without the message reading as an advertisement the sender did not choose.
 */
export function articleShare(input: { title: string; excerpt: string; url: string }) {
  return compose(
    input.title,
    [
      input.excerpt,
      /* `compose` drops empty rows, so the blank line that separates the
         summary from the sign-off has to travel with the row itself. */
      '\nFree counselling on degree admissions for working professionals, from GetMyDegree.',
    ],
    input.url,
  )
}

/** The plain opener behind the floating button. */
export const generalEnquiry =
  'Hello GetMyDegree, I would like to know more about degree admission and counselling.'

export function courseEnquiry(input: {
  code: string
  name: string
  slug?: string
  fullName: string
  phone: string
  email?: string
  question?: string
}) {
  return compose(
    `Course enquiry: ${input.code}`,
    [
      `Programme: ${input.name}`,
      `Name: ${input.fullName}`,
      `Phone: ${input.phone}`,
      input.email ? `Email: ${input.email}` : null,
      input.question ? `Notes: ${input.question}` : null,
    ],
    input.slug ? `${site.url}/courses/${input.slug}` : site.url,
  )
}

export function counsellingRequest(input: {
  fullName: string
  phone: string
  email: string
  program: string
  message?: string
}) {
  return compose('Counselling request', [
    `Name: ${input.fullName}`,
    `Phone: ${input.phone}`,
    `Email: ${input.email}`,
    `Interested in: ${input.program}`,
    input.message ? `Notes: ${input.message}` : null,
  ])
}

/** A call-back request from the navbar, where no course is in play. */
export function callbackRequest(input: {
  fullName: string
  phone: string
  email?: string
  question?: string
}) {
  return compose('Call back request', [
    `Name: ${input.fullName}`,
    `Phone: ${input.phone}`,
    input.email ? `Email: ${input.email}` : null,
    input.question ? `About: ${input.question}` : null,
  ])
}

/** Built by the chat panel from the answers the visitor picked. */
export function chatEnquiry(input: { goal: string; level: string; name?: string; phone?: string }) {
  return compose('Enquiry from the website', [
    `Looking for: ${input.goal}`,
    `Situation: ${input.level}`,
    input.name ? `Name: ${input.name}` : null,
    input.phone ? `Phone: ${input.phone}` : null,
  ])
}
