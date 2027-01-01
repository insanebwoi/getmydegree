import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, BadgeCheck, CalendarDays, Check, GraduationCap, Layers, TriangleAlert } from 'lucide-react'
import { Seo } from '../components/Seo'
import { metaFor } from '../data/meta'
import { courseSchema } from '../data/schema'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { ApplyDialog } from '../components/ApplyDialog'
import {
  admissionForCourse,
  courseDetail,
  courseFaqs,
  courseSlug,
  eligibilityFor,
  getCourse,
  relatedCourses,
  studyFormatFor,
} from '../data/courses'
import { GuideLinks } from '../components/GuideLinks'
import NotFound from './NotFound'

export default function Course() {
  const { slug = '' } = useParams()
  const course = getCourse(slug)
  const [applying, setApplying] = useState(false)

  if (!course) return <NotFound />

  const level = course.level === 'UG' ? 'Undergraduate' : 'Postgraduate'
  const detail = courseDetail[course.code]
  const faqs = courseFaqs[course.code]
  const isBtech = course.code === 'B.Tech'
  // Social work is the one distance programme with time in the field.
  const attendance = course.code === 'MSW' ? 'Supervised field work' : 'No attendance'
  const format = course.delivery?.format ?? `Distance / online, ${attendance.toLowerCase()}`
  const facts = [
    { icon: GraduationCap, label: 'Level', value: `${level} (${course.level})` },
    { icon: CalendarDays, label: 'Duration', value: course.years },
    { icon: Layers, label: 'Field', value: course.field },
    { icon: BadgeCheck, label: 'Study format', value: format },
  ]

  return (
    <>
      <Seo {...metaFor(`/courses/${slug}`)} schema={courseSchema(slug)} />
      {applying && <ApplyDialog course={course} onClose={() => setApplying(false)} />}

      {/* Breadcrumbs, matching the BreadcrumbList in the page schema. */}
      <nav aria-label="Breadcrumb" className="shell pt-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          <li>
            <Link to="/" className="hover:text-navy">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/courses" className="hover:text-navy">
              Courses
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">
            {course.code}
          </li>
        </ol>
      </nav>

      {/*
        The banner is drawn, not photographed: brand washes over a masked
        hairline grid, with the programme code set as its own mark. Nine
        programme pages would otherwise mean nine more images to load and
        maintain, for a block that carries no information a photograph could.
      */}
      <section className="shell pt-1 pb-10 sm:pb-14 lg:pb-16">
        <div className="course-banner panel relative isolate overflow-hidden border-transparent px-4 py-12 text-center sm:px-8 sm:py-16 lg:py-20">
          <div aria-hidden="true" className="course-grid absolute inset-0 -z-10" />

          <Reveal className="relative mx-auto max-w-2xl">
            <span className="badge text-ink/80">{course.delivery ? `${level} programme` : course.name}</span>
            <h1 className="t-h1 mt-4">
              {course.delivery ? (
                <>
                  {course.code} {course.delivery.headline}{' '}
                  <span className="text-navy">in Kerala</span>
                </>
              ) : (
                <>
                  {course.code === 'MBA' ? 'Online and distance' : 'Distance'} {course.code}{' '}
                  <span className="text-navy">in Kerala</span>
                </>
              )}
            </h1>
            <p className="t-body mx-auto mt-4 max-w-xl text-ink/80">{course.body}</p>

            {/* The three facts a reader checks before anything else. */}
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-xs font-medium text-ink/75 sm:text-sm">
              {[course.years, course.field, course.delivery ? course.delivery.recognition : attendance].map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-navy/10 bg-white/70 px-3 py-1.5 backdrop-blur-sm"
                >
                  {fact}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setApplying(true)}
                className="btn btn-arrow btn-primary justify-center"
              >
                Apply for {course.code}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <Link to="/contact" className="btn btn-arrow btn-outline-navy justify-center">
                Ask about eligibility
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/*
        The search that brings most people here is "distance B.Tech", and the
        answer to it is the most useful thing on the page, so it comes first.
      */}
      {isBtech && (
        <div className="shell pb-10 sm:pb-14">
          <Reveal>
            <div className="card card-p flex flex-col gap-4 border-gold/60 bg-gold/10 sm:flex-row sm:items-start">
              <TriangleAlert size={22} className="shrink-0 text-gold-700" aria-hidden="true" />
              <div>
                <h2 className="t-h3">Looking for a distance B.Tech in Kerala? Read this first</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  A B.Tech by distance or online mode is not valid in India: the UGC does not permit
                  engineering in those modes, and Kerala PSC and most employers reject such degrees.
                  The legitimate way to earn a B.Tech while you keep your job is an{' '}
                  <strong>AICTE-approved B.Tech for working professionals</strong>, with classes in
                  the evenings and at weekends, and lateral entry to the second year if you hold a
                  diploma. That is the programme we counsel and place you into.
                </p>
                <Link to="/blog/distance-btech-kerala" className="link-navy mt-3 inline-block text-sm font-medium">
                  The full guide: distance B.Tech in Kerala, and the valid route
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      )}

      <Section align="left" title={`What the ${course.code} covers`}>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="card card-p">
              <dt className="flex items-center gap-2 text-xs font-medium text-muted">
                <f.icon size={14} className="text-navy" aria-hidden="true" />
                {f.label}
              </dt>
              <dd className="mt-2 text-sm font-medium text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="card card-p">
            <h2 className="t-h3">Who can apply</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{eligibilityFor(course)}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {isBtech ? (
                <>
                  Holding a polytechnic diploma? Read{' '}
                  <Link to="/blog/lateral-entry-degree" className="link-navy">
                    how lateral entry to the second year works
                  </Link>
                  .
                </>
              ) : (
                <>
                  If you left an earlier degree partway, read{' '}
                  <Link to="/blog/credit-transfer-explained" className="link-navy">
                    how credit transfer works for completed semesters
                  </Link>
                  .
                </>
              )}
            </p>
          </div>

          <div className="card card-p">
            <h2 className="t-h3">How you study</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{studyFormatFor(course)}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              For a realistic picture of the weekly hours, see{' '}
              <Link to="/blog/studying-while-working-full-time" className="link-navy">
                finishing a degree while working full time
              </Link>
              .
            </p>
          </div>
        </div>

        {/*
          What this programme covers and where it leads. Without it every
          course page was the same words with one line swapped, which reads as
          templated to a reader and to a crawler alike.
        */}
        {detail && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="card card-p">
              <h2 className="t-h3">What you study</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The core of a {course.code}. Exact papers and electives are set by the awarding
                university.
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {detail.subjects.map((subject) => (
                  <li key={subject} className="flex items-start gap-2 text-sm text-muted">
                    <Check size={14} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                    {subject}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card card-p">
              <h2 className="t-h3">Where it leads</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{detail.suits}</p>
              <ul className="mt-4 grid gap-2">
                {detail.careers.map((career) => (
                  <li key={career} className="flex items-start gap-2 text-sm text-muted">
                    <ArrowRight
                      size={14}
                      className="mt-0.5 shrink-0 text-gold-700"
                      aria-hidden="true"
                    />
                    {career}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-6 card card-p">
          <h2 className="t-h3">Admission process</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {admissionForCourse.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy-50 text-xs font-semibold text-navy">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            The awarding university, its recognition status and the fee for a given intake are
            confirmed in writing during counselling, since they vary by programme and academic year.
          </p>
        </div>
      </Section>

      {faqs && (
        <Section align="left" title={`${course.code} questions, answered`}>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="card card-p group">
                <summary className="cursor-pointer list-none font-display text-base font-medium text-ink marker:hidden">
                  <h3 className="inline">{faq.question}</h3>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Section>
      )}

      <Section
        align="left"
        title="Related programmes"
        intro="Other degrees students weigh against this one."
      >
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {relatedCourses(slug).map((c, i) => (
            <Reveal key={c.code} delay={i * 60} className="h-full min-w-0">
              <li className="h-full">
                <Link
                  to={`/courses/${courseSlug(c)}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-[var(--shadow-soft)]"
                >
                  <span className="font-display text-lg font-semibold text-navy">{c.code}</span>
                  <span className="mt-1 text-sm leading-snug text-ink group-hover:underline">
                    {c.name}
                  </span>
                  <span className="mt-auto pt-3 text-xs text-muted">
                    {c.years} · {c.field}
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>

        <GuideLinks path={`/courses/${slug}`} className="mt-8" />

        {/*
          The page ends on an action rather than a list. A reader who has come
          this far has read the eligibility and the admission steps   the next
          thing they need is the way in.
        */}
        <div className="card card-p mt-10 flex flex-col items-start gap-5 bg-navy-950 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="t-h3 font-display font-medium">Ready to apply for {course.code}?</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65">
              Send your details and a counsellor confirms your eligibility, the university and the
              fee before anything is paid.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => setApplying(true)}
              className="btn btn-gold cursor-pointer justify-center"
            >
              Apply now
            </button>
            <Link to="/contact" className="btn btn-ghost-dark justify-center">
              Talk to a counsellor
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
