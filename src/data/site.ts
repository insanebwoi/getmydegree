/** Single source of truth for all site copy. Edit text here, not in the pages. */

export const site = {
  name: 'Get My Degree',
  shortName: 'Get My Degree',
  legalName: 'GetMyDegree Institutions',
  url: 'https://getmydegreeedu.com',
  tagline: 'Complete Your Degree. Restart Your Career.',
  description:
    'Get My Degree offers flexible, UGC recognized UG & PG degree programs and academic credit transfer for working professionals, dropouts and gap-year students across India.',
  email: 'getmydegreeedu@gmail.com',
  phone: '+91 90744 11277',
  phoneHref: '+919074411277',
  /** Text on every call button. The numbers appear in the branch picker the
   *  button opens, so the button itself does not carry one. */
  callLabel: 'Call us now',
  officeHours: 'Mon–Sat · 9am to 7pm',
  established: 2021,
  social: {
    facebook: 'https://www.facebook.com/share/1DPK5ojbSY/',
    instagram: 'https://www.instagram.com/get_my_degree/',
    threads: 'https://www.threads.com/@get_my_degree',
  },
} as const

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'B.Tech', to: '/courses/btech' },
  { label: 'Credit transfer', to: '/credit-transfer' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export const centers = [
  {
    city: 'Thrissur',
    /** What callers call the branch, used in the call picker. */
    branch: 'Thrissur',
    address: 'Vadanappilly Centre, Beach Road, Labba Building, 1st Floor, Thrissur',
    phone: '90744 11277',
    phoneHref: '+919074411277',
    locality: 'Vadanappally',
    postalCode: '680614',
    map: 'https://www.google.com/maps/search/?api=1&query=Labba+Building+Beach+Road+Vadanappally+Thrissur+680614',
    /** The article written for this district, linked from every footer. */
    guide: { to: '/blog/distance-education-thrissur', label: 'Distance education in Thrissur' },
  },
  {
    city: 'Malappuram',
    branch: 'Tirur',
    address: 'Near Tirur Bus Stand, Forza Mall, Malappuram',
    phone: '73566 44343',
    phoneHref: '+917356644343',
    locality: 'Tirur',
    postalCode: '676101',
    map: 'https://www.google.com/maps/search/?api=1&query=Forza+Mall+Tirur+Malappuram+676101',
    guide: { to: '/blog/distance-education-malappuram', label: 'Distance education in Malappuram (Tirur)' },
  },
]

/** `logo` takes a path such as '/images/logos/rtu.svg' once real artwork
 *  exists; until then the hero sets the institution name as a wordmark. */
export const universities: {
  name: string
  /** URL segment for the university's own page. */
  slug: string
  location: string
  body: string
  logo?: string
  /* The line across the card's foot. UK institutions are outside the UGC and
     UPSC frame, so they carry their own claim rather than a borrowed one. */
  validity: string
  /* Same reason as validity: a UK university is not UGC approved. */
  badge: string
  /** Institution type, as the university itself is constituted. */
  type: string
  /** What the university offers. Levels only   never a programme list we
   *  cannot confirm is running in a given academic year. */
  offers: string[]
  /** Points a counsellor would make on the phone. Nothing here asserts a fee,
   *  an intake date, a ranking or a placement figure. */
  highlights: string[]
  /** Postal address parts, for the schema; `location` is the display line. */
  address: { locality: string; region: string; country: 'IN' | 'GB' }
  /** The university's own site. */
  website: string
  /** Where each fact on the page can be checked. Public pages only. */
  sources: { label: string; url: string }[]
}[] = [
    {
      name: 'Rabindranath Tagore University',
      slug: 'rabindranath-tagore-university',
      location: 'Raisen, near Bhopal, Madhya Pradesh',
      body: 'State private university established in 2010 (formerly AISECT University), recognized by the UGC under Section 2(f) and regulated by the Madhya Pradesh Private Universities Regulatory Commission.',
      badge: 'UGC Approved',
      validity: 'UGC Recognized · Govt Jobs · UPSC · PSC',
      type: 'State private university',
      offers: ['Undergraduate degrees', 'Postgraduate degrees', 'Doctoral programmes'],
      highlights: [
        'Programmes across multiple disciplines, so a change of field at PG level is usually possible',
        'Study without attendance requirements, around a full-time job',
        'Credit transfer considered for semesters already completed elsewhere',
      ],
      address: { locality: 'Raisen', region: 'Madhya Pradesh', country: 'IN' },
      website: 'https://rntu.ac.in/',
      sources: [
        { label: 'University profile (rntu.ac.in)', url: 'https://rntu.ac.in/' },
        { label: 'UGC list of private universities', url: 'https://www.ugc.gov.in/universitydetails/university?type=privte' },
      ],
    },
    {
      name: 'PRIST Deemed University',
      slug: 'prist-deemed-university',
      location: 'Vallam, Thanjavur, Tamil Nadu',
      body: 'Ponnaiyah Ramajayam Institute of Science and Technology, declared a deemed-to-be university under Section 3 of the UGC Act in 2008, with its main campus at Vallam, Thanjavur.',
      badge: 'UGC Approved',
      validity: 'UGC Recognized · Govt Jobs · UPSC · PSC',
      type: 'Deemed-to-be university',
      offers: ['Undergraduate degrees', 'Postgraduate degrees'],
      highlights: [
        'A deemed-to-be university under Section 3 of the UGC Act, so it awards its own degrees',
        'Engineering, science, arts, commerce and management schools on one campus',
        'Suited to working professionals continuing an interrupted degree',
        'Documentation and enrolment handled by your counsellor end to end',
      ],
      address: { locality: 'Thanjavur', region: 'Tamil Nadu', country: 'IN' },
      website: 'https://www.prist.ac.in/',
      sources: [
        { label: 'Mandatory disclosure (prist.ac.in)', url: 'https://www.prist.ac.in/wp-content/uploads/2023/02/MANDATORY-DISCLOSURE-V3.pdf' },
        { label: 'UGC list of deemed universities', url: 'https://www.ugc.gov.in/universitydetails/university?type=deemed' },
      ],
    },
    {
      name: 'Bharathidasan University',
      slug: 'bharathidasan-university',
      location: 'Tiruchirappalli, Tamil Nadu',
      body: 'State university established in 1982, NAAC A+ accredited, offering UG, PG and doctoral programs through its Centre for Distance and Online Education.',
      badge: 'UGC Approved',
      validity: 'UGC Recognized · Govt Jobs · UPSC · PSC',
      type: 'State university',
      offers: ['Undergraduate degrees', 'Postgraduate degrees', 'Doctoral programmes'],
      highlights: [
        'NAAC accredited A+ in its third cycle, and recognized by the UGC under sections 2(f) and 12(B)',
        'Distance and online programmes run through the university\u2019s own centre, recognized by the UGC Distance Education Bureau',
        'Arts, science, commerce, computer applications and management streams at both UG and PG level',
        'Learner support centres handle mentoring, so study fits around a full-time job',
      ],
      address: { locality: 'Tiruchirappalli', region: 'Tamil Nadu', country: 'IN' },
      website: 'https://www.bdu.ac.in/',
      sources: [
        { label: 'Centre for Distance and Online Education', url: 'https://www.bdu.ac.in/cde/' },
        { label: 'UGC-DEB recognised institutions', url: 'https://deb.ugc.ac.in/' },
      ],
    },
    {
      name: 'Marjon University',
      slug: 'marjon-university',
      location: 'Plymouth, United Kingdom',
      body: 'Plymouth Marjon University traces its history to St John\u2019s College, founded in London in 1840, and has held full university status since 2013. For Indian government posts, a UK degree usually needs UGC equivalence.',
      badge: 'UK Recognized',
      validity: 'UK Degree · UGC Equivalence for India',
      type: 'UK university',
      offers: ['Undergraduate degrees', 'Postgraduate degrees'],
      highlights: [
        'A UK government recognized award, held to UK quality assurance',
        'An option for students who want a degree recognized outside India',
        'Entry requirements and English language criteria are confirmed case by case',
      ],
      address: { locality: 'Plymouth', region: 'Devon', country: 'GB' },
      website: 'https://www.marjon.ac.uk/',
      sources: [
        { label: 'History of Marjon (marjon.ac.uk)', url: 'https://www.marjon.ac.uk/about-marjon/history/' },
        { label: 'UGC equivalence for foreign degrees (2025 regulations)', url: 'https://www.ugc.gov.in/' },
      ],
    },
  ]

export const mbaModules = [
  'Strategic Management',
  'International Marketing',
  'Leadership & HR',
  'Sustainability & Business',
  'Dissertation Included',
  'Monthly Intakes',
]

export const pricing = [
  { label: 'MBA', price: '₹6,000' },
  { label: 'BSc Business', price: '₹7,500' },
  { label: 'MA Programs', price: '₹6,500' },
  { label: 'Start From', price: '₹1,000' },
]

export const testimonials = [
  {
    name: 'Vishnu P K',
    role: 'Alumni',
    quote: 'Completing my degree was the best decision. The support and guidance were excellent.',
  },
  {
    name: 'Sarangi Sajith',
    role: 'Alumni',
    quote: 'My journey was truly transformative. I gained confidence and real-world skills.',
  },
  {
    name: 'Muhammed Shibil',
    role: 'Alumni',
    quote: 'A great learning experience with strong career support throughout.',
  },
  {
    name: 'Fathima',
    role: 'Alumni',
    quote: 'Flexible learning helped me achieve my goals with confidence and clarity.',
  },
]

export const stats = [
  { value: '10,000+', label: 'Graduates' },
  { value: '2021', label: 'Established' },
  { value: '9+', label: 'UG & PG Programs' },
  { value: '4', label: 'Partner Universities' },
]

export const trustPoints = [
  {
    no: '01',
    title: 'UGC Recognized Programs',
    body: 'Every program we offer is delivered through a recognized university partner.',
  },
  {
    no: '02',
    title: 'Fast Admission Process',
    body: 'Documentation, verification and enrolment completed within 48 hours.',
  },
  {
    no: '03',
    title: 'Affordable Fees',
    body: 'Transparent pricing with monthly EMI plans and no hidden charges.',
  },
  {
    no: '04',
    title: 'Dedicated Support',
    body: 'A personal academic counselor stays with you from admission to graduation.',
  },
  {
    no: '05',
    title: 'Flexible Study Options',
    body: 'Study online, at your own pace, around your job and family commitments.',
  },
]

export const validity = [
  {
    title: 'Government Jobs',
    body: 'Meets the graduate eligibility bar for UPSC, PSC and SSC recruitment.',
  },
  { title: 'Private Sector', body: 'A recognized qualification for roles that require a degree.' },
  {
    title: 'Higher Education',
    body: 'Accepted for masters and doctoral admission, subject to each institution’s criteria.',
  },
]

export type Course = {
  code: string
  name: string
  field: string
  body: string
  level: 'UG' | 'PG'
  years: string
  /**
   * Set only where a programme is not taken by distance or online. Every other
   * course page says "Distance", "no attendance" and "UGC recognized"; an
   * engineering degree cannot honestly say any of those, so it carries its
   * own words for each.
   */
  delivery?: {
    /** Follows the code in the H1, in place of the "Distance" lead-in. */
    headline: string
    /** Short format label, for the fact card and the hero chip. */
    format: string
    /** Recognition line on the listing card, in place of "UGC recognized". */
    recognition: string
    /** schema.org CourseInstance courseMode. */
    courseMode: 'online' | 'onsite' | 'blended'
  }
}

export const courses: Course[] = [
  {
    code: 'B.Tech',
    name: 'Bachelor of Technology',
    field: 'Engineering & Technology',
    body: 'An AICTE-approved engineering degree for working professionals, with classes outside working hours and lateral entry to the second year for diploma holders.',
    level: 'UG',
    years: '4 years (3 by lateral entry)',
    delivery: {
      headline: 'for Working Professionals',
      format: 'Evening / weekend classes',
      recognition: 'AICTE approved',
      courseMode: 'onsite',
    },
  },
  {
    code: 'B.Com',
    name: 'Bachelor of Commerce',
    field: 'Finance & Accounting',
    body: 'Build expertise in financial reporting, taxation, and accounting practices.',
    level: 'UG',
    years: '3 years',
  },
  {
    code: 'BBA',
    name: 'Bachelor of Business Administration',
    field: 'Business & Management',
    body: 'Master business strategy, operations, and modern management principles.',
    level: 'UG',
    years: '3 years',
  },
  {
    code: 'BCA',
    name: 'Bachelor of Computer Applications',
    field: 'IT & Software Development',
    body: 'Develop programming, systems, and software engineering skills.',
    level: 'UG',
    years: '3 years',
  },
  {
    code: 'BA',
    name: 'Bachelor of Arts',
    field: 'Humanities & Communication',
    body: 'Sharpen critical thinking, writing, and communication abilities.',
    level: 'UG',
    years: '3 years',
  },
  {
    code: 'B.Sc',
    name: 'Bachelor of Science',
    field: 'Science & Technology',
    body: 'Pursue specializations across science and emerging technology fields.',
    level: 'UG',
    years: '3 years',
  },
  {
    code: 'MBA',
    name: 'Master of Business Administration',
    field: 'Leadership & Strategy',
    body: 'Advanced management for senior roles and strategic decision-making.',
    level: 'PG',
    years: '2 years',
  },
  {
    code: 'MCA',
    name: 'Master of Computer Applications',
    field: 'Advanced IT & Programming',
    body: 'Deep technical mastery for senior software and architecture roles.',
    level: 'PG',
    years: '2 years',
  },
  {
    code: 'M.Com',
    name: 'Master of Commerce',
    field: 'Finance & Analytics',
    body: 'Specialized commerce with a strong analytics foundation.',
    level: 'PG',
    years: '2 years',
  },
  {
    code: 'MSW',
    name: 'Master of Social Work',
    field: 'Social Work & Development',
    body: 'Drive change in community development and social services.',
    level: 'PG',
    years: '2 years',
  },
]

export const eligibility = [
  { level: 'Undergraduate', points: ['12th Pass (Recognized Board)', 'Minimum 3-Year Gap'] },
  { level: 'Postgraduate', points: ["Bachelor's Degree", 'Minimum 2-Year Gap'] },
]

/**
 * What the degree does, each with the line that explains it. `icon` names the
 * mark drawn beside it; the mapping lives with the section that renders them.
 */
export const courseHighlights: { icon: string; title: string; body: string }[] = [
  {
    icon: 'faster',
    title: 'Complete 3-Year Degree Faster',
    body: 'Credit transfer carries your completed semesters across, so you resume rather than restart.',
  },
  {
    icon: 'certificate',
    title: 'Official Certificates Provided',
    body: 'Degree, consolidated marksheet and provisional certificate, issued by the university itself.',
  },
  {
    icon: 'government',
    title: 'Valid for Government Jobs',
    body: 'Accepted for UPSC, PSC, SSC and state services, on the same footing as a regular degree.',
  },
  {
    icon: 'growth',
    title: 'Career Growth & Promotions',
    body: 'The qualification most promotion and salary bands are gated on, completed alongside the job.',
  },
  {
    icon: 'higher',
    title: 'Higher Studies (India & Abroad)',
    body: 'Accepted for master’s and doctoral admission at home and overseas.',
  },
  {
    icon: 'attestation',
    title: 'Migration & Attestation Support',
    body: 'Migration certificates and attestation handled for you, whenever an employer asks.',
  },
]

/** The one true sequence on the site: what actually happens, in order. */
export const admissionSteps = [
  {
    step: '01',
    title: 'Talk to a counselor',
    body: 'A 20-minute call. We map your existing credits, your gap years and your goal to the right program.',
    when: 'Day 0',
  },
  {
    step: '02',
    title: 'Submit documents',
    body: 'Marksheets, ID and photographs. We verify eligibility and confirm credit transfer where it applies.',
    when: 'Day 1',
  },
  {
    step: '03',
    title: 'Enrolment confirmed',
    body: 'The university issues your enrolment number. Fees can be split into monthly instalments from here.',
    when: 'Within 48 hours',
  },
  {
    step: '04',
    title: 'Study and graduate',
    body: 'Learn at your own pace around work, with assessment set by the university that awards your degree.',
    when: '2–3 years',
  },
]

/** Situation → path. Not a sequence, so it carries no numbering. */
export const paths = [
  {
    situation: 'You dropped out',
    answer: 'Credit transfer',
    to: '/credit-transfer',
    body: 'Completed semesters are carried across, so you resume rather than restart.',
  },
  {
    situation: 'You are working full time',
    answer: 'Study around the job',
    to: '/blog/studying-while-working-full-time',
    body: 'No attendance requirement and no fixed class hours, so study fits around your shifts.',
  },
  {
    situation: 'You have hit a ceiling',
    answer: 'A recognized degree',
    to: '/courses',
    body: 'The qualification most promotion and salary bands are gated on, completed alongside the job.',
  },
  {
    situation: 'You are sitting for government exams',
    answer: 'UPSC and PSC eligible',
    to: '/blog/is-a-distance-degree-valid-for-government-jobs',
    body: 'Degrees from UGC recognized universities. Eligibility for a given post follows that exam’s notification.',
  },
]

/**
 * The hero runs as three slides. Each pairs a photograph with the promise that
 * picture makes, so the words change with the image rather than sitting still
 * over a slideshow. The first is what gets prerendered and what search engines
 * and no-JS visitors see.
 */
export type HeroSlide = {
  image: 'hero-portrait' | 'hero-portrait-2' | 'hero-portrait-3'
  headline: [string, string]
  body: string
  /** Phones get the same promise in half the words   `body` is written for
   *  the desktop column, where there is room for the qualifiers. */
  shortBody: string
}

export const heroSlides: HeroSlide[] = [
  {
    image: 'hero-portrait',
    headline: ['Finish Your Degree,', 'Restart Your Career'],
    body: 'Complete an unfinished degree after discontinuing studies, or study for a new UGC recognized degree around your job   no entrance exam, no attendance, admission confirmed within 48 hours.',
    shortBody: 'Complete an unfinished degree, or study for a new one, around your job.',
  },
  {
    image: 'hero-portrait-2',
    headline: ['Study Around Your Job,', 'Not Instead Of It'],
    body: 'No attendance and no fixed class hours. The work fits into evenings and weekends at whatever pace your week allows.',
    shortBody: 'No attendance, no fixed hours. The work fits your evenings and weekends.',
  },
  {
    image: 'hero-portrait-3',
    headline: ['A Degree That Counts', 'Where It Matters'],
    body: 'Awarded by UGC recognized universities in India and by Marjon University in the UK   for government roles, promotions and further study.',
    shortBody:
      'From approved universities in India and the UK. Valid for government roles and promotions.',
  },
]
