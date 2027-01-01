import { courses, type Course } from './site'

/**
 * Course detail pages. Everything here is derived from the programme data
 * already in `site.ts` plus the generic admission facts that apply to every
 * programme we place students into. Nothing university-specific, no fees and
 * no recognition claims are asserted per programme, because those vary by
 * university and academic year and are confirmed at counselling.
 */

export const courseSlug = (course: Course) =>
  course.code.toLowerCase().replace(/\./g, '').replace(/\s+/g, '-')

export function getCourse(slug: string) {
  return courses.find((c) => courseSlug(c) === slug)
}

/** Same level first, then the rest   used for "related programmes" links. */
export function relatedCourses(slug: string, count = 4) {
  const course = getCourse(slug)
  if (!course) return courses.slice(0, count)
  const others = courses.filter((c) => courseSlug(c) !== slug)
  const sameLevel = others.filter((c) => c.level === course.level)
  return [...sameLevel, ...others.filter((c) => c.level !== course.level)].slice(0, count)
}

/** Who a programme is open to. Kept at the level the site can stand behind. */
export function eligibilityFor(course: Course) {
  if (course.code === 'B.Tech')
    return 'A three-year diploma in engineering for lateral entry to the second year, or Plus Two with Physics and Mathematics for the first year — and, for the working-professional route, current employment. The work-experience and distance-from-workplace conditions are set by AICTE and the institution, and are checked at counselling.'
  return course.level === 'UG'
    ? 'Class 12 (or an equivalent recognized qualification). Students who left an earlier degree partway may be eligible for credit transfer into a later year.'
    : 'A completed bachelor’s degree from a recognized university. The relevant discipline depends on the programme and the university.'
}

export const studyFormat =
  'Distance and online learning, with no attendance requirement and no fixed class hours, so the programme runs alongside full-time work.'

/** How a given programme is studied. Engineering is the exception: the UGC
 *  does not permit it by distance or online, so it is taught in person,
 *  outside working hours. */
export function studyFormatFor(course: Course) {
  if (course.code === 'B.Tech')
    return 'Classroom and laboratory sessions held in the evenings and at weekends at an AICTE-approved institution, so you keep your job while you study. Engineering is not offered by distance or online mode, because the practical work has to be done in a lab.'
  if (course.code === 'MSW')
    return 'Distance and online learning with no fixed class hours, plus supervised field work with an approved agency, often near where you live. The university sets the field work hours, so ask for them in writing before you enrol.'
  return studyFormat
}

/**
 * Questions answered on a programme's own page, and marked up as FAQPage.
 * Written for the searches people actually make   "distance B.Tech Kerala" is
 * one of them, and the honest answer is the useful one.
 */
export const courseFaqs: Record<string, { question: string; answer: string }[]> = {
  'B.Tech': [
    {
      question: 'Is a distance B.Tech valid in Kerala?',
      answer:
        'No. The UGC does not permit engineering degrees by distance or online mode, and in 2017 the Supreme Court held distance engineering degrees awarded without AICTE approval to be invalid. Kerala PSC, government departments and most employers will not accept one. The valid route for someone who is working is an AICTE-approved B.Tech for working professionals.',
    },
    {
      question: 'What is a B.Tech for working professionals?',
      answer:
        'A regular, AICTE-approved B.Tech in which classes are scheduled in the evenings and at weekends so that employed students can attend. It leads to the same B.Tech degree as the full-time programme, with the same labs, examinations and credits.',
    },
    {
      question: 'Can I join B.Tech directly in the second year after a diploma?',
      answer:
        'Yes. Holders of a three-year diploma in engineering can join the second year through lateral entry and finish the B.Tech in three years instead of four, usually in the same or a related branch.',
    },
    {
      question: 'Which B.Tech branches are available for working professionals?',
      answer:
        'It depends on the institution and the year. Civil, mechanical, electrical, electronics and computer science are the branches most often offered. Your counsellor confirms which branches are open near your workplace for the current intake.',
    },
    {
      question: 'Is a working-professional B.Tech valid for government jobs and the Gulf?',
      answer:
        'An AICTE-approved B.Tech from a recognized university is a regular engineering degree, so it is accepted wherever a B.Tech is the requirement, including Kerala PSC and attestation for Gulf jobs. Check the approval of the specific institution before you enrol; we show you where to verify it.',
    },
  ],
  MBA: [
    {
      question: 'Who is eligible for an online or distance MBA in Kerala?',
      answer:
        'Anyone with a completed bachelor’s degree, in any subject, from a recognized university. Some universities also set a minimum mark or hold their own test or interview. Work experience is usually not required for an Indian online MBA.',
    },
    {
      question: 'Is an online MBA valid?',
      answer:
        'Yes, if the university is UGC recognized and its MBA has UGC-DEB entitlement in your mode for the session you join. The UGC’s 2020 regulations then treat it as equivalent to a campus MBA. Posts that ask for a regular course of study are the exception, so read the notification first.',
    },
    {
      question: 'What is the difference between an online and a distance MBA?',
      answer:
        'The degree title is the same. An online MBA uses a learning platform with recorded and live sessions, and usually online or proctored exams. A distance MBA relies more on study material, with exams at a centre.',
    },
    {
      question: 'Can I study for an MBA while working full time?',
      answer:
        'Yes. Plan for six to ten hours a week, and check when the exams fall against the busy weeks at your job. Ask which specialisations are open in your mode and session before you choose a university.',
    },
  ],
  MSW: [
    {
      question: 'Is a distance MSW valid in Kerala?',
      answer:
        'It is accepted for most NGO, CSR and social work jobs when the university is UGC recognized and the MSW has UGC-DEB entitlement for your session. It does not meet the rule for posts that ask for a regular course of study, as the Kerala High Court confirmed in January 2026.',
    },
    {
      question: 'Do I have to do field work in a distance MSW?',
      answer:
        'Yes. Supervised field work is a core part of every MSW. In distance programmes it is usually a placement with an approved agency, often near your home, recorded in a journal and assessed. Ask the university for the exact hours in writing.',
    },
    {
      question: 'Who can join an MSW?',
      answer:
        'Graduates in any subject from a recognized university can usually apply. Check the exact rule at the university you choose.',
    },
    {
      question: 'Can I take a medical or psychiatric social work specialisation by distance?',
      answer:
        'Be careful with these two. In 2025 the UGC stopped distance and online programmes covered by the allied and healthcare professions law, and it is not clear how that applies to them. Get the university’s written confirmation before you enrol.',
    },
  ],
  'B.Com': [
    {
      question: 'Is a distance B.Com valid for jobs in Kerala?',
      answer:
        'Yes, if the university is UGC recognized and the B.Com has UGC-DEB entitlement for your session. It then counts as equivalent to a regular B.Com. A few government posts ask for a regular course of study, so read the notification for the post you want.',
    },
    {
      question: 'What jobs can I get after a distance B.Com?',
      answer:
        'Common routes are accounts assistant, billing and GST work, private and cooperative banks, insurance and office administration. It also meets the graduate requirement for many PSC posts and accounts roles in the Gulf, where the degree needs attestation.',
    },
    {
      question: 'Can I finish a B.Com I left halfway?',
      answer:
        'Often, yes. Papers you passed at a recognized university may count towards the new degree through credit transfer. The receiving university decides which papers it accepts, so bring every marksheet you have.',
    },
  ],
  BCA: [
    {
      question: 'Is a distance or online BCA valid?',
      answer:
        'Yes, if the university is UGC recognized and the BCA has UGC-DEB entitlement in your mode for the session you join. It is then equivalent to a regular BCA, and it is the most direct route to an MCA later. Check the entitlement yourself before you pay.',
    },
    {
      question: 'Can I join a BCA without a computer background?',
      answer:
        'Yes. The first semester usually starts from the basics, and regular practice matters more than earlier knowledge. Some universities ask for mathematics at Plus Two, so check the rule for your programme.',
    },
    {
      question: 'Will a BCA get me a software job?',
      answer:
        'It meets the degree requirement at many companies, but recruiters also test your coding. Two or three working projects help as much as the degree. IT support, software testing and junior web development are realistic first jobs.',
    },
  ],
}

/** Shown as the admission sequence on every course page. */
export const admissionForCourse = [
  'Free counselling call to confirm eligibility and the right programme',
  'Document check   ID, previous marksheets and any earlier degree transcripts',
  'University application prepared and submitted on your behalf',
  'Confirmation of admission and enrolment, with fee instalments arranged',
]

/**
 * Which programmes each guide should point a reader to. Keyed by post slug, so
 * an article about credit transfer leads to the degrees people actually resume,
 * and one about government jobs leads to the degrees those posts ask for.
 */
export const guideCourses: Record<string, { codes: string[]; label: string }> = {
  'get-my-degree-official-guide': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'UGC-approved degrees completed through Get My Degree',
  },
  'get-my-degree-reviews-validity-guide': {
    codes: ['BA', 'B.Com', 'MBA', 'MCA'],
    label: 'Programmes valid for government jobs, PSC and corporate promotions',
  },
  'credit-transfer-explained': {
    codes: ['B.Com', 'BBA', 'BCA', 'BA'],
    label: 'Degrees students most often resume with transferred credits',
  },
  'is-a-distance-degree-valid-for-government-jobs': {
    codes: ['BA', 'B.Com', 'B.Sc', 'BBA'],
    label: 'Bachelor’s degrees that meet the graduate eligibility bar',
  },
  'studying-while-working-full-time': {
    codes: ['MBA', 'M.Com', 'BBA', 'BCA'],
    label: 'Programmes built to run alongside a full-time job',
  },
  'what-a-degree-costs-and-how-emi-works': {
    codes: ['B.Com', 'BBA', 'MBA', 'MCA'],
    label: 'Programmes to compare on duration and fee structure',
  },
  'best-degree-options-for-working-professionals': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes that most often fit around a full-time job',
  },
  'ugc-deb-approval-search-verify-recognition': {
    codes: ['BA', 'B.Com', 'BBA', 'MBA'],
    label: 'Programmes we place students into, at recognized universities',
  },
  'online-degree-admission-deadlines': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes admitting in the current cycle',
  },
  'bba-vs-bcom-for-career-growth': {
    codes: ['BBA', 'B.Com', 'MBA', 'M.Com'],
    label: 'The two pathways, and where each one continues',
  },
  'masters-degree-while-working-full-time': {
    codes: ['MBA', 'M.Com', 'MCA', 'MSW'],
    label: 'Postgraduate programmes built around working hours',
  },
  'ugc-updates-for-online-degree-applicants': {
    codes: ['BA', 'B.Com', 'BBA', 'MBA'],
    label: 'Programmes at universities entitled for distance and online mode',
  },
  'how-to-choose-the-right-online-university': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes to compare across our partner universities',
  },
  'kerala-online-mca-msc-it-programs': {
    codes: ['MCA', 'BCA', 'B.Sc', 'MBA'],
    label: 'Technical programmes for working IT professionals',
  },
  'naac-grades-and-nirf-rankings-explained': {
    codes: ['BA', 'B.Com', 'BBA', 'MBA'],
    label: 'Programmes at accredited partner universities',
  },
  'ai-and-digital-skills-in-degree-curriculums': {
    codes: ['BCA', 'B.Sc', 'MCA', 'MBA'],
    label: 'Programmes carrying data and digital electives',
  },
  'distance-mba-admission-process': {
    codes: ['MBA', 'M.Com', 'MCA', 'BBA'],
    label: 'The MBA, and the programmes most often compared with it',
  },
  'dual-degree-pathways-under-ugc-guidelines': {
    codes: ['B.Com', 'BBA', 'BA', 'MBA'],
    label: 'Programmes commonly taken as the second degree',
  },
  'degrees-for-defence-and-public-sector-employees': {
    codes: ['BA', 'B.Com', 'B.Sc', 'MBA'],
    label: 'Degrees that meet most government eligibility criteria',
  },
  'academic-bank-of-credits-abc-id-explained': {
    codes: ['B.Com', 'BBA', 'BCA', 'BA'],
    label: 'Programmes students most often resume with transferred credits',
  },
  'top-online-masters-for-corporate-careers': {
    codes: ['MBA', 'M.Com', 'MCA', 'MSW'],
    label: 'Postgraduate programmes for corporate progression',
  },
  'degree-admission-cycles-july-and-january': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes open in the current admission cycle',
  },
  'online-vs-distance-degree-modes': {
    codes: ['BA', 'B.Com', 'BBA', 'MCA'],
    label: 'Programmes offered in both modes',
  },
  'degree-requirements-for-executive-promotions': {
    codes: ['BBA', 'B.Com', 'MBA', 'BA'],
    label: 'The fastest recognized routes to a graduate qualification',
  },
  'red-flags-before-enrolling-in-an-online-degree': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes at universities we have verified',
  },
  'bsc-vs-bca-for-tech-jobs': {
    codes: ['BCA', 'B.Sc', 'B.Tech', 'MCA'],
    label: 'The two pathways, and where each one continues',
  },
  'equivalence-of-online-and-campus-degrees': {
    codes: ['BA', 'B.Com', 'BBA', 'MBA'],
    label: 'Degrees awarded by recognized universities',
  },
  'degrees-for-healthcare-and-shift-workers': {
    codes: ['B.Com', 'BA', 'BBA', 'MSW'],
    label: 'Programmes that work around a rotating roster',
  },
  'nri-and-international-students-indian-degrees': {
    codes: ['B.Com', 'BBA', 'MBA', 'MCA'],
    label: 'Programmes most often taken from outside India',
  },
  'proctored-exams-and-assessment-models': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes and how each one is assessed',
  },
  'flexible-degree-options-in-kerala': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes we place Kerala students into',
  },
  'pg-diploma-vs-masters-degree': {
    codes: ['MBA', 'M.Com', 'MCA', 'MSW'],
    label: 'Master’s degrees, where only a degree will do',
  },
  'micro-credentials-and-specializations': {
    codes: ['MBA', 'BBA', 'BCA', 'M.Com'],
    label: 'Programmes offering named specialisations',
  },
  'step-by-step-degree-application-guide': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes to start an application with',
  },
  'credit-transfer-degree-kerala': {
    codes: ['B.Com', 'BBA', 'BCA', 'BA'],
    label: 'Degrees students most often resume with transferred credits',
  },
  'complete-discontinued-degree-kerala': {
    codes: ['B.Com', 'BBA', 'BA', 'B.Sc'],
    label: 'Degrees people most often return to finish',
  },
  'distance-education-thrissur': {
    codes: ['B.Com', 'BBA', 'BA', 'MBA'],
    label: 'Programmes students in Thrissur most often ask about',
  },
  'distance-education-malappuram': {
    codes: ['B.Com', 'BA', 'BBA', 'MBA'],
    label: 'Programmes students in Malappuram most often ask about',
  },
  'bharathidasan-university-distance-education': {
    codes: ['BA', 'B.Com', 'MBA', 'M.Com'],
    label: 'Programmes to compare before you apply',
  },
  'prist-university-online-degree': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes to compare before you apply',
  },
  'rabindranath-tagore-university-distance-degree': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes to compare before you apply',
  },
  'marjon-university-uk-mba-kerala': {
    codes: ['MBA', 'M.Com'],
    label: 'Indian postgraduate programmes to compare it with',
  },
  'online-mba-kerala-working-professionals': {
    codes: ['MBA', 'M.Com', 'MCA'],
    label: 'Postgraduate programmes built around working hours',
  },
  'distance-bcom-kerala': {
    codes: ['B.Com', 'BBA', 'M.Com', 'MBA'],
    label: 'The degree, and where it continues',
  },
  'online-bca-kerala': {
    codes: ['BCA', 'B.Sc', 'MCA'],
    label: 'The degree, and where it continues',
  },
  'distance-msw-kerala': {
    codes: ['MSW', 'BA'],
    label: 'The degree, and the route to it',
  },
  'distance-ba-kerala-psc': {
    codes: ['BA', 'B.Com', 'B.Sc'],
    label: 'Bachelor’s degrees that meet the graduate eligibility bar',
  },
  'distance-degree-valid-kerala-psc': {
    codes: ['BA', 'B.Com', 'B.Sc', 'BBA'],
    label: 'Bachelor’s degrees that meet the graduate eligibility bar',
  },
  'online-degree-valid-gulf-jobs': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes Gulf applicants most often ask about',
  },
  'degree-attestation-gulf': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes Gulf applicants most often ask about',
  },
  'btech-working-professionals-kerala': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'kerala-btech-lateral-entry-let': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'aicte-working-professional-btech-rules': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'online-btech-valid-india': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'supreme-court-distance-engineering-ruling': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'diploma-vs-btech-salary-promotion': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'diploma-holder-btech-while-working': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'part-time-btech-kerala': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-ai-data-science-scope': {
    codes: ['B.Tech', 'BCA', 'MCA', 'B.Sc'],
    label: 'Engineering, and the IT routes you can study at a distance',
  },
  'best-btech-branch-2026': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-civil-engineering-kerala-scope': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-mechanical-ev-scope': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-electrical-solar-ev-jobs': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'vlsi-semiconductor-careers-btech': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'kerala-psc-assistant-engineer-btech': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'amie-vs-btech': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'saudi-council-of-engineers-btech': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-gulf-engineer-jobs': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'nba-accreditation-washington-accord': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'fake-btech-certificate-agents': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-dropout-complete-kerala': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-gate-psu-jobs': {
    codes: ['B.Tech', 'MCA', 'MBA'],
    label: 'The B.Tech, and where engineers go next',
  },
  'mtech-working-professionals-kerala': {
    codes: ['B.Tech', 'MCA', 'MBA'],
    label: 'The B.Tech, and postgraduate routes alongside it',
  },
  'btech-mba-engineers': {
    codes: ['MBA', 'B.Tech', 'MCA'],
    label: 'The MBA, and the engineering degree before it',
  },
  'engineering-skills-2026-employers': {
    codes: ['B.Tech', 'MCA', 'BCA', 'MBA'],
    label: 'Degrees that carry these skills',
  },
  'women-engineers-career-break-kerala': {
    codes: ['B.Tech', 'BCA', 'MCA', 'MBA'],
    label: 'Programmes that fit a return to work',
  },
  'btech-fees-kerala-working-professionals': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-vs-bca-mca-it-jobs': {
    codes: ['B.Tech', 'BCA', 'MCA'],
    label: 'The two routes compared here',
  },
  'kerala-engineering-jobs-2026': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'btech-working-professionals-faq': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid B.Tech route, and degrees you can take by distance',
  },
  'keam-2027-preparation': {
    codes: ['B.Tech', 'BCA', 'B.Sc'],
    label: 'The B.Tech, and the degrees to keep as a back-up',
  },
  'btech-admission-calendar-2027-kerala': {
    codes: ['B.Tech', 'MCA', 'MBA'],
    label: 'The B.Tech, and where engineers go next',
  },
  'kerala-psc-jobs-for-btech-graduates': {
    codes: ['B.Tech', 'MBA'],
    label: 'The degree these posts ask for',
  },
  'polytechnic-diploma-to-btech-branch': {
    codes: ['B.Tech', 'BCA', 'B.Sc'],
    label: 'The B.Tech your diploma leads to',
  },
  'btech-after-30-working-professionals': {
    codes: ['B.Tech', 'BCA', 'MBA'],
    label: 'The working-professional B.Tech, and the alternatives',
  },
  'govt-aided-self-financing-btech-college-kerala': {
    codes: ['B.Tech'],
    label: 'The B.Tech for working professionals',
  },
  'btech-cyber-security-scope': {
    codes: ['B.Tech', 'BCA', 'MCA'],
    label: 'Routes into a security career',
  },
  'btech-robotics-mechatronics-scope': {
    codes: ['B.Tech', 'MCA'],
    label: 'The B.Tech, and where it continues',
  },
  'btech-education-loan-scholarship-kerala': {
    codes: ['B.Tech'],
    label: 'The B.Tech for working professionals',
  },
  'ktu-exams-credits-grading-explained': {
    codes: ['B.Tech'],
    label: 'The KTU B.Tech for working professionals',
  },
  'distance-btech-kerala': {
    codes: ['B.Tech', 'BCA', 'B.Sc', 'MCA'],
    label: 'The valid engineering route, and the alternatives by distance',
  },
  'lateral-entry-degree': {
    codes: ['B.Tech', 'B.Com', 'BBA', 'BCA'],
    label: 'Degrees people most often join partway',
  },
  'degree-with-supplementary-papers': {
    codes: ['B.Com', 'BBA', 'BA', 'B.Sc'],
    label: 'Degrees people most often return to finish',
  },
  'degree-after-long-gap': {
    codes: ['B.Com', 'BBA', 'BA', 'MBA'],
    label: 'Programmes that fit a return after years away',
  },
  'degree-after-plus-two-working': {
    codes: ['B.Com', 'BBA', 'BCA', 'BA'],
    label: 'Bachelor’s degrees to start from Plus Two',
  },
  'spot-fake-degree-provider': {
    codes: ['BA', 'B.Com', 'BBA', 'MBA'],
    label: 'Programmes we place students into, at recognized universities',
  },
  'credit-transfer-vs-lateral-entry': {
    codes: ['B.Com', 'BBA', 'BCA', 'BA'],
    label: 'Degrees students most often resume',
  },
  'online-vs-regular-mba': {
    codes: ['MBA', 'M.Com'],
    label: 'Postgraduate programmes built around working hours',
  },
  'mcom-vs-mba': {
    codes: ['M.Com', 'MBA'],
    label: 'The two programmes compared here',
  },
  'government-jobs-distance-degree-kerala': {
    codes: ['BA', 'B.Com', 'B.Sc', 'BBA'],
    label: 'Bachelor’s degrees that meet the graduate eligibility bar',
  },
  'degree-for-gulf-returnees': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Programmes returnees most often ask about',
  },
  'degree-for-housewives-kerala': {
    codes: ['BA', 'B.Com', 'MSW', 'BBA'],
    label: 'Programmes that fit around home and family',
  },
  'degree-for-kerala-government-employees': {
    codes: ['BA', 'B.Com', 'MBA', 'MSW'],
    label: 'Programmes to check against your service rules',
  },
  'dropout-to-graduate-success-story': {
    codes: ['B.Com', 'BBA', 'BA', 'BCA'],
    label: 'Degrees people most often return to finish',
  },
  'distance-degree-faq-kerala': {
    codes: ['BA', 'B.Com', 'BBA', 'MBA'],
    label: 'Programmes we place students into, at recognized universities',
  },
  'migration-certificate-kerala-university': {
    codes: ['B.Com', 'BA', 'BBA', 'BCA'],
    label: 'Degrees students most often move into from a Kerala university',
  },
  'courses-not-allowed-distance-education-ugc': {
    codes: ['BA', 'B.Com', 'BBA', 'BCA'],
    label: 'Programmes that are allowed in distance and online mode',
  },
  'online-mba-vs-executive-mba': {
    codes: ['MBA', 'M.Com'],
    label: 'The online MBA, and the other master’s for managers',
  },
  'mba-specialisation-working-professionals': {
    codes: ['MBA', 'M.Com', 'BBA'],
    label: 'The MBA, and where a specialisation starts',
  },
  'career-options-after-distance-ba-kerala': {
    codes: ['BA', 'MSW', 'MBA'],
    label: 'The BA, and the master’s degrees that follow it',
  },
  'mba-after-bba-or-job-first': {
    codes: ['BBA', 'MBA', 'M.Com'],
    label: 'The BBA, and the master’s degrees after it',
  },
  'distance-degree-background-verification': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Degrees from universities we have verified',
  },
  'infopark-technopark-jobs-bcom-bba': {
    codes: ['B.Com', 'BBA', 'MBA', 'BCA'],
    label: 'Degrees that lead to these roles',
  },
  'kerala-fyugp-vs-distance-degree': {
    codes: ['BA', 'B.Com', 'BBA', 'B.Sc'],
    label: 'Three-year degrees you can take while working',
  },
  'one-year-pg-distance-ugc-2026': {
    codes: ['MBA', 'M.Com', 'MCA', 'MSW'],
    label: 'Master’s degrees you can take while working',
  },
  'recognition-of-prior-learning-credits': {
    codes: ['B.Com', 'BBA', 'BA', 'BCA'],
    label: 'Degrees working adults most often complete',
  },
  'ai-tools-distance-degree-study': {
    codes: ['BCA', 'B.Com', 'BBA', 'MBA'],
    label: 'Programmes you can study this way',
  },
  'employer-sponsored-degree-india': {
    codes: ['MBA', 'B.Com', 'BBA', 'MCA'],
    label: 'Programmes employers most often sponsor',
  },
  'mba-after-distance-degree-kmat-cat': {
    codes: ['MBA', 'BA', 'B.Com', 'BBA'],
    label: 'The MBA, and the degrees that lead to it',
  },
  'bcom-vs-bcom-acca-kerala': {
    codes: ['B.Com', 'M.Com', 'MBA'],
    label: 'The B.Com, and where it continues',
  },
  'bca-eligibility-commerce-humanities': {
    codes: ['BCA', 'B.Sc', 'MCA'],
    label: 'The BCA, and the routes beside it',
  },
  'msw-vs-ma-sociology': {
    codes: ['MSW', 'BA'],
    label: 'The MSW, and the degree before it',
  },
  'hospital-healthcare-management-mba-kerala': {
    codes: ['MBA', 'BBA', 'MSW'],
    label: 'Management and social-sector programmes',
  },
  'bed-after-distance-degree-kerala': {
    codes: ['BA', 'B.Sc', 'B.Com'],
    label: 'Degrees that lead to a B.Ed',
  },
  'sgou-open-university-kerala-guide': {
    codes: ['BA', 'B.Com', 'BBA', 'MBA'],
    label: 'Programmes at universities we have verified',
  },
  'ignou-vs-online-university': {
    codes: ['B.Com', 'BBA', 'BA', 'MBA'],
    label: 'Online programmes at universities we have verified',
  },
  'degree-certificate-digilocker-nad': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Degrees from universities we have verified',
  },
  'degree-certificate-name-correction': {
    codes: ['B.Com', 'BBA', 'BA', 'MBA'],
    label: 'Degrees from universities we have verified',
  },
  'duplicate-degree-certificate-kerala': {
    codes: ['B.Com', 'BBA', 'BA', 'MBA'],
    label: 'Degrees from universities we have verified',
  },
  'career-change-at-30-online-degree': {
    codes: ['BBA', 'BCA', 'MBA', 'B.Com'],
    label: 'Programmes that fit a career change',
  },
  'data-analytics-career-without-engineering': {
    codes: ['BCA', 'B.Sc', 'B.Com', 'MCA'],
    label: 'The degree routes into data work',
  },
  'digital-marketing-career-after-bba': {
    codes: ['BBA', 'B.Com', 'MBA'],
    label: 'Degrees that lead into marketing',
  },
  'finish-degree-2027-plan': {
    codes: ['B.Com', 'BBA', 'BA', 'BCA'],
    label: 'Degrees you can finish in 2027',
  },
  'kas-exam-degree-eligibility': {
    codes: ['BA', 'B.Com', 'BBA', 'B.Sc'],
    label: 'Degrees that meet the graduation requirement',
  },
  'wes-evaluation-distance-degree': {
    codes: ['B.Com', 'BBA', 'BCA', 'MBA'],
    label: 'Degrees from universities we have verified',
  },
}

/**
 * What each programme actually covers, and where it leads.
 *
 * Without this every course page was the same 459 words with a one-line
 * description swapped in   B.Com and BBA differed by seven words, which is
 * the shape of thin templated content whatever the metadata says. Subjects
 * are the standard core of each degree and careers are the roles they
 * ordinarily lead to; neither asserts a syllabus for a named university,
 * because that varies by institution and academic year.
 */
export const courseDetail: Record<
  string,
  { subjects: string[]; careers: string[]; suits: string }
> = {
  'B.Tech': {
    subjects: [
      'Engineering mathematics',
      'Engineering physics and chemistry',
      'Branch core: civil, mechanical, electrical, electronics or computer science',
      'Laboratory and workshop practice',
      'Engineering design and drawing',
      'Final-year project',
    ],
    careers: [
      'Engineer grade in your current company',
      'Kerala PSC and central government engineering posts',
      'Site, design and maintenance engineer roles',
      'Gulf engineering jobs, after attestation',
      'Further study: M.Tech, MBA',
    ],
    suits:
      'Diploma holders and technicians already working in engineering who need the B.Tech to move from a technician or supervisor grade into an engineer grade.',
  },
  'B.Com': {
    subjects: [
      'Financial accounting',
      'Corporate and business law',
      'Cost and management accounting',
      'Taxation',
      'Auditing',
      'Business economics',
    ],
    careers: [
      'Accountant',
      'Audit assistant',
      'Tax consultant',
      'Banking and finance roles',
      'Further study: M.Com, MBA, CA',
    ],
    suits:
      'People already working in accounts, billing or finance who need the qualification their role is graded against.',
  },
  BBA: {
    subjects: [
      'Principles of management',
      'Marketing',
      'Human resource management',
      'Organisational behaviour',
      'Business statistics',
      'Entrepreneurship',
    ],
    careers: [
      'Team lead and supervisor roles',
      'Sales and marketing',
      'Operations',
      'HR coordination',
      'Further study: MBA',
    ],
    suits:
      'People running a team or a small business who want the management vocabulary and the degree to go with the experience.',
  },
  BCA: {
    subjects: [
      'Programming fundamentals',
      'Data structures',
      'Database management',
      'Operating systems',
      'Web technologies',
      'Software engineering',
    ],
    careers: [
      'Junior developer',
      'Support and QA roles',
      'Database and systems administration',
      'Further study: MCA, MSc IT',
    ],
    suits:
      'People working in IT support or self-taught in code who need a recognized qualification behind the skills.',
  },
  BA: {
    subjects: [
      'Language and literature',
      'Communication',
      'Sociology or political science',
      'History',
      'Psychology',
      'Critical writing',
    ],
    careers: [
      'Government recruitment where a graduate degree is the bar',
      'Teaching after B.Ed',
      'Content and communications',
      'Further study: MA',
    ],
    suits:
      'People whose goal is the graduate qualification itself   most often for a government exam or a promotion band.',
  },
  'B.Sc': {
    subjects: [
      'Core science specialisation',
      'Mathematics',
      'Statistics',
      'Laboratory and practical work',
      'Research method',
      'Computer applications',
    ],
    careers: [
      'Technical and laboratory roles',
      'Government science posts',
      'Teaching after B.Ed',
      'Further study: MSc',
    ],
    suits:
      'People in technical work who need the formal science degree their next role or exam requires.',
  },
  MBA: {
    subjects: [
      'Strategic management',
      'Financial management',
      'Marketing management',
      'Operations and supply chain',
      'Business analytics',
      'Leadership',
    ],
    careers: [
      'Manager and senior manager roles',
      'Business development',
      'Consulting',
      'Promotion into leadership bands',
    ],
    suits:
      'Working professionals with a bachelor’s degree who have hit the ceiling a postgraduate qualification is gating.',
  },
  MCA: {
    subjects: [
      'Advanced programming',
      'Algorithms',
      'Cloud and distributed systems',
      'Machine learning foundations',
      'Software architecture',
      'Project work',
    ],
    careers: [
      'Senior developer',
      'Systems architect',
      'Technical lead',
      'Government IT posts requiring a PG degree',
    ],
    suits:
      'Developers who need a postgraduate qualification for a senior title or a government technical post.',
  },
  'M.Com': {
    subjects: [
      'Advanced accounting',
      'Financial management',
      'Business research',
      'Direct and indirect taxation',
      'Managerial economics',
      'Analytics',
    ],
    careers: ['Senior accountant', 'Finance manager', 'Lecturer after NET', 'Further study: PhD'],
    suits:
      'Commerce graduates in finance roles who want the postgraduate qualification for seniority or teaching.',
  },
  MSW: {
    subjects: [
      'Social work practice',
      'Community organisation',
      'Counselling',
      'Social policy and legislation',
      'Field work',
      'Research method',
    ],
    careers: [
      'NGO and development sector roles',
      'Medical and psychiatric social work',
      'CSR',
      'Government welfare posts',
    ],
    suits:
      'People working in community, welfare or NGO settings who need the professional qualification the sector asks for.',
  },
}
