import { centers, courses, site, type Course } from './data/site'
import { courseSlug, eligibilityFor, studyFormatFor } from './data/courses'
import { publishedPosts } from './data/posts'

/**
 * The tools themselves. Three read what the pages already show; the fourth
 * opens the enquiry form and stops there. No tool takes a visitor's details or
 * sends anything: the visitor fills in the form and presses send themselves.
 */

type Tool = {
  name: string
  description: string
  inputSchema: object
  annotations?: { readOnlyHint?: boolean }
  execute: (input: Record<string, unknown>) => Promise<unknown>
}

export type ModelContext = {
  registerTool?: (tool: Tool, options?: { signal?: AbortSignal }) => unknown
}

const MAX_GUIDES = 10

const codes = courses.map((course) => course.code)

function searchGuides(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = publishedPosts().filter((post) => {
    const text = `${post.title} ${post.excerpt} ${post.category} ${post.keywords ?? ''}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })
  return {
    total: found.length,
    guides: found.slice(0, MAX_GUIDES).map((post) => ({
      title: post.title,
      summary: post.excerpt,
      published: post.date,
      url: `${site.url}/blog/${post.slug}`,
    })),
  }
}

function toolList(openEnquiry: (course?: Course) => void): Tool[] {
  return [
    {
      name: 'search_guides',
      description:
        'Search the published guides on degree completion, credit transfer, university recognition, fees and exams in India. Returns up to 10 titles, summaries and links, newest first.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'A few keywords, such as "credit transfer" or "PSC".' },
        },
        required: ['query'],
      },
      annotations: { readOnlyHint: true },
      execute: async ({ query }) => searchGuides(String(query ?? '')),
    },
    {
      name: 'list_courses',
      description:
        'List the degree programmes Get My Degree counsels for, with duration, eligibility and how each is studied. Fees and the awarding university are confirmed by a counsellor.',
      inputSchema: {
        type: 'object',
        properties: {
          level: { type: 'string', enum: ['UG', 'PG'], description: 'Leave out for both levels.' },
        },
      },
      annotations: { readOnlyHint: true },
      execute: async ({ level }) => ({
        courses: courses
          .filter((course) => !level || course.level === level)
          .map((course) => ({
            code: course.code,
            name: course.name,
            level: course.level,
            field: course.field,
            duration: course.years,
            eligibility: eligibilityFor(course),
            studyFormat: studyFormatFor(course),
            url: `${site.url}/courses/${courseSlug(course)}`,
          })),
      }),
    },
    {
      name: 'get_contact_details',
      description: 'Get the phone numbers, email, opening hours and addresses of the counselling centres.',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      execute: async () => ({
        email: site.email,
        hours: site.officeHours,
        centres: centers.map((center) => ({
          name: center.branch,
          phone: center.phoneHref,
          address: center.address,
          postalCode: center.postalCode,
          map: center.map,
        })),
      }),
    },
    {
      name: 'open_enquiry_form',
      description:
        'Open the enquiry form on this page, for one course or for a general call back. This sends nothing: the visitor enters their own details, submits the form, then presses send in WhatsApp.',
      inputSchema: {
        type: 'object',
        properties: {
          course: { type: 'string', enum: codes, description: 'Leave out for a general call back.' },
        },
      },
      execute: async ({ course: code }) => {
        const course = courses.find((c) => c.code === code)
        if (code && !course) throw new Error(`Unknown course. Use one of: ${codes.join(', ')}.`)
        openEnquiry(course)
        return `The enquiry form is open${course ? ` for ${course.code}` : ''}. Nothing has been sent. The visitor needs to fill it in and submit it.`
      },
    },
  ]
}

/** Registers every tool; aborting `signal` takes them away again. */
export async function registerTools(
  context: ModelContext,
  openEnquiry: (course?: Course) => void,
  signal: AbortSignal,
) {
  if (signal.aborted) return
  await Promise.allSettled(
    toolList(openEnquiry).map(async (tool) => context.registerTool?.(tool, { signal })),
  )
}
