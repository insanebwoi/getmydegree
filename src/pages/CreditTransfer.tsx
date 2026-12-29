import { Link } from 'react-router-dom'
import { Check, Phone, X } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/PageHero'
import { CallMenu } from '../components/CallMenu'
import { GuideLinks } from '../components/GuideLinks'
import { Section } from '../components/Section'
import { Reveal } from '../components/Reveal'
import { pageMeta } from '../data/meta'
import { creditTransferSchema } from '../data/schema'
import { courseSlug } from '../data/courses'
import { creditTransferFaqs } from '../data/creditTransfer'
import { courses, site, universities } from '../data/site'

const link = 'text-navy underline underline-offset-4 hover:no-underline'

const transfers = [
  'Passed papers from a UGC recognized university, in the same or a closely related discipline.',
  'Foundation and language papers, since most programmes have an equivalent.',
  'Papers recent enough for the receiving university, which sets its own time limit.',
  'Credits already recorded against your Academic Bank of Credits (ABC) ID.',
]

const doesNot = [
  'Backlog papers you never cleared, which carry no credit to transfer.',
  'Study at an institution that was not recognized when you attended.',
  'A change of discipline so wide that no paper maps across, such as engineering into social work.',
]

const documents = [
  'Every semester marksheet you hold (the previous university can issue duplicates of lost ones).',
  'The transfer or migration certificate from your previous institution, if one was issued.',
  'Your Plus Two (12th) certificate.',
  'The course structure or syllabus of what you completed, if you have it.',
  'An identity document and passport photographs.',
]

const steps = [
  {
    title: 'Send what you have',
    body: 'Share your marksheets on WhatsApp or bring them to our Thrissur or Malappuram centre. If you are in Kochi, Kozhikode or elsewhere in Kerala, you can start on WhatsApp. The first assessment is free.',
  },
  {
    title: 'We map your credits',
    body: 'We compare the papers you passed against the programmes our partner universities run and tell you, in writing, how much of the degree remains and at which university.',
  },
  {
    title: 'You check the university',
    body: 'Before paying anything you get the university name, the programme, its DEB entitlement for your admission year and the full fee, so you can verify them yourself.',
  },
  {
    title: 'Enrol and finish',
    body: 'The university admits you with the credits it has accepted, and you study only the remaining papers, around your job.',
  },
]

const checks = [
  {
    title: 'The university',
    body: 'It must be recognized by the UGC. Look it up on the UGC website yourself, not on a brochure.',
  },
  {
    title: 'The programme and year',
    body: 'A distance or online programme needs UGC-DEB entitlement for the session you join. Approval in an earlier year is not enough.',
  },
  {
    title: 'What you need the degree for',
    body: 'Read the job notification first. A few Kerala PSC posts ask for a regular course of study, and employers abroad may ask for attestation or equivalency.',
  },
]

const limits = [
  {
    figure: '50%',
    title: 'Earned where you graduate',
    body: 'At least half of your credits must come from the university that awards the degree. In a three-year degree, that is about three semesters.',
  },
  {
    figure: '7 years',
    title: 'The longest credits stay valid',
    body: 'This is the ceiling for credits held in the Academic Bank of Credits. A university may set a shorter period.',
  },
  {
    figure: '2021-22',
    title: 'Where the credit bank starts',
    body: 'Only credits from this academic year onwards can move through the bank. Older papers depend on the receiving university’s own rules.',
  },
]

const situations = [
  {
    who: 'Passed one to three semesters, then stopped',
    route: 'Credit transfer into the same or a related degree is worth assessing.',
  },
  {
    who: 'Passed four or five semesters',
    route: 'Ask your old university first. Rejoining may leave less to study than a transfer, because of the 50% rule.',
  },
  {
    who: 'Finished the course, but have backlog papers',
    route: 'Try the supplementary exams at your old university. Consider a transfer if that is closed to you.',
  },
  {
    who: 'Studied before 2021-22',
    route: 'Your marksheets are assessed directly by the receiving university. Get its decision in writing.',
  },
  {
    who: 'Left a B.Tech midway',
    route: 'Rejoin, lateral entry or a different degree. A distance B.Tech is not valid.',
  },
  {
    who: 'Hold a three-year diploma',
    route: 'You probably need lateral entry, which is a different route from credit transfer.',
  },
]

const feeParts = [
  'Tuition for the semesters you still have to study.',
  'University registration and enrolment.',
  'Examination fees, including any centre charges.',
  'Marksheet, certificate and convocation charges.',
  'Attestation, only if you will use the degree abroad.',
]

export default function CreditTransfer() {
  // B.Tech has its own section above: it cannot be finished by distance transfer.
  const ug = courses.filter((c) => c.level === 'UG' && c.code !== 'B.Tech')
  const partners = universities.filter((u) => u.type !== 'UK university')
  return (
    <>
      <Seo {...pageMeta['/credit-transfer']} schema={creditTransferSchema} />

      <PageHero
        image="credit-transfer-banner"
        badge="Credit transfer"
        title="Credit transfer degree in Kerala"
        intro="Left a degree partway through? The papers you passed can often count towards a new one, so you finish what remains instead of starting again. We check your marksheets free, in Thrissur, Malappuram or on WhatsApp."
      >
        <Link to="/contact" className="btn btn-primary">
          Get a free credit assessment
        </Link>
        <CallMenu className="btn btn-ghost">
          <Phone size={16} aria-hidden="true" />
          {site.callLabel}
        </CallMenu>
      </PageHero>

      <Section
        badge="How it works"
        title="What is a credit transfer degree?"
        intro="It is a degree you finish at a second university, using papers you already passed at the first. Every paper you pass at a recognized university carries credits. The second university compares those papers with its own syllabus, accepts the ones that match and admits you at a later stage of the course. The receiving university always makes the final decision."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="card card-p h-full">
              <h3 className="t-h3 font-display font-medium">What usually transfers</h3>
              <ul className="mt-4 grid gap-3">
                {transfers.map((t) => (
                  <li key={t} className="flex gap-2.5 text-base text-muted md:text-sm">
                    <Check size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card card-p h-full">
              <h3 className="t-h3 font-display font-medium">What usually does not</h3>
              <ul className="mt-4 grid gap-3">
                {doesNot.map((t) => (
                  <li key={t} className="flex gap-2.5 text-base text-muted md:text-sm">
                    <X size={18} className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        badge="Validity"
        title="Is a credit transfer degree valid?"
        intro="Yes, if the university that awards it is UGC recognized and the programme was approved for your admission year. It is an ordinary degree of that university. Check three things before you pay anyone, including us."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {checks.map((c, i) => (
            <Reveal key={c.title} delay={i * 70}>
              <div className="card card-p h-full">
                <h3 className="t-h3 font-display font-medium">{c.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted md:text-sm">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-base text-muted md:text-sm">
          Read more on{' '}
          <Link to="/blog/distance-degree-valid-kerala-psc" className={link}>
            Kerala PSC and distance degrees
          </Link>
          ,{' '}
          <Link to="/blog/online-degree-valid-gulf-jobs" className={link}>
            jobs in the UAE and the Gulf
          </Link>{' '}
          and{' '}
          <Link to="/blog/ugc-deb-approval-search-verify-recognition" className={link}>
            how to check DEB approval
          </Link>
          .
        </p>
      </Section>

      <Section
        badge="Limits"
        title="How many credits can you transfer?"
        intro="These limits come from the UGC rules for the Academic Bank of Credits (ABC), the national record that lets credits move between universities."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {limits.map((l, i) => (
            <Reveal key={l.title} delay={i * 70}>
              <div className="card card-p h-full">
                <p className="font-display text-3xl font-semibold text-navy">{l.figure}</p>
                <h3 className="mt-3 t-h3 font-display font-medium">{l.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted md:text-sm">{l.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        badge="Eligibility"
        title="Who is eligible, and which route fits"
        intro="You need passed papers from a university that was UGC recognized when you studied there, marksheets to prove them, and a new course close enough for the papers to match."
      >
        <Reveal>
          <div className="card mx-auto max-w-4xl overflow-hidden">
            <table className="w-full text-left text-base md:text-sm">
              <thead className="bg-navy-50 font-display text-ink">
                <tr>
                  <th scope="col" className="w-2/5 px-4 py-3 font-medium sm:px-6">
                    Your situation
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                    Where to start
                  </th>
                </tr>
              </thead>
              <tbody>
                {situations.map((r) => (
                  <tr key={r.who} className="border-t border-line align-top">
                    <th scope="row" className="px-4 py-3.5 font-medium text-ink sm:px-6">
                      {r.who}
                    </th>
                    <td className="px-4 py-3.5 text-muted sm:px-6">{r.route}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <p className="mx-auto mt-8 max-w-2xl text-center text-base text-muted md:text-sm">
          This applies whether you studied under Calicut, Kerala, MG, Kannur or a university outside
          the state. See{' '}
          <Link to="/blog/credit-transfer-vs-lateral-entry" className={link}>
            credit transfer and lateral entry compared
          </Link>
          .
        </p>
      </Section>

      <Section badge="Process" title="From marksheets to enrolment">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <li className="card card-p h-full list-none">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-50 font-display text-sm font-medium text-navy">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 t-h3 font-display font-medium">{s.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted md:text-sm">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section badge="Documents and fees" title="What to bring, and what you pay for">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="card card-p h-full">
              <h3 className="t-h3 font-display font-medium">Documents for the assessment</h3>
              <ul className="mt-4 grid gap-3">
                {documents.map((d) => (
                  <li key={d} className="flex gap-2.5 text-base text-muted md:text-sm">
                    <Check size={18} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card card-p h-full">
              <h3 className="t-h3 font-display font-medium">Credit transfer fees</h3>
              <p className="mt-4 text-base text-muted md:text-sm">
                Fees depend on the university, the programme and how many papers remain. Ask for each
                of these in writing:
              </p>
              <ul className="mt-3 grid gap-3">
                {feeParts.map((f) => (
                  <li key={f} className="flex gap-2.5 text-base text-muted md:text-sm">
                    <Check size={18} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-base text-muted md:text-sm">
                Our{' '}
                <Link to="/blog/what-a-degree-costs-and-how-emi-works" className={link}>
                  guide to degree costs and instalments
                </Link>{' '}
                explains each one.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        badge="B.Tech"
        title="B.Tech credit transfer in Kerala"
        intro="Be careful with this one. Engineering cannot be studied by distance or online mode in India, so nobody can validly move your B.Tech credits into a distance B.Tech."
      >
        <Reveal>
          <div className="card card-p mx-auto max-w-3xl">
            <h3 className="t-h3 font-display font-medium">What you can do instead</h3>
            <ul className="mt-4 grid gap-3">
              <li className="flex gap-2.5 text-base text-muted md:text-sm">
                <Check size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  Rejoin or clear pending papers, if you are still inside your university’s time
                  limit. For most students that means KTU.
                </span>
              </li>
              <li className="flex gap-2.5 text-base text-muted md:text-sm">
                <Check size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  Use lateral entry if you hold a diploma or B.Sc, including the{' '}
                  <Link to="/courses/btech" className={link}>
                    B.Tech for working professionals
                  </Link>
                  . Semesters of an unfinished B.Tech do not qualify you by themselves.
                </span>
              </li>
              <li className="flex gap-2.5 text-base text-muted md:text-sm">
                <Check size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  Move to a BCA or B.Sc if your goal is an IT or graduate job. Some of your papers may
                  count, if the university allows it.
                </span>
              </li>
            </ul>
            <p className="mt-5 text-base text-muted md:text-sm">
              Full guide:{' '}
              <Link to="/blog/btech-dropout-complete-kerala" className={link}>
                how to complete a discontinued B.Tech in Kerala
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </Section>

      <Section
        badge="Programmes"
        title="Degrees and universities"
        intro="Credit transfer is most common in undergraduate degrees, where people stopped after a year or two. No university accepts every transfer, so treat any “credit transfer university list” as a starting point and get acceptance in writing."
      >
        <div className="flex flex-wrap justify-center gap-2.5">
          {ug.map((c) => (
            <Link key={c.code} to={`/courses/${courseSlug(c)}`} className="btn btn-ghost">
              {c.code}: {c.name}
            </Link>
          ))}
        </div>
        <h3 className="mt-10 text-center t-h3 font-display font-medium">
          Our partner universities in India
        </h3>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {partners.map((u) => (
            <Link key={u.slug} to={`/universities/${u.slug}`} className="btn btn-ghost">
              {u.name}
            </Link>
          ))}
        </div>
      </Section>

      <Section badge="Questions" title="Credit transfer questions">
        <div className="mx-auto grid max-w-3xl gap-3">
          {creditTransferFaqs.map((f) => (
            <details key={f.question} className="card card-p group">
              <summary className="cursor-pointer font-display text-base font-semibold text-ink">
                <h3 className="inline">{f.question}</h3>
              </summary>
              <p className="mt-3 text-base leading-relaxed text-muted md:text-sm">{f.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          More detail in our guides to{' '}
          <Link to="/blog/credit-transfer-explained" className="text-navy underline-offset-4 hover:underline">
            what happens to completed credits
          </Link>{' '}
          and the{' '}
          <Link
            to="/blog/academic-bank-of-credits-abc-id-explained"
            className="text-navy underline-offset-4 hover:underline"
          >
            Academic Bank of Credits ID
          </Link>
          . Official sources:{' '}
          <a href="https://www.abc.gov.in/" className="text-navy underline-offset-4 hover:underline">
            ABC portal
          </a>
          ,{' '}
          <a href="https://deb.ugc.ac.in/" className="text-navy underline-offset-4 hover:underline">
            UGC Distance Education Bureau
          </a>
          .
        </p>
      </Section>

      <Section badge="Guides" title="Read more on completing a degree">
        <GuideLinks path="/credit-transfer" />
      </Section>
    </>
  )
}
