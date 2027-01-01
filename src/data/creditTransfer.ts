/**
 * Copy for /credit-transfer that both the page and its JSON-LD use, so the
 * FAQ a reader sees and the FAQ a search engine reads are the same text.
 *
 * The limits come from the UGC (Establishment and Operation of Academic Bank
 * of Credits in Higher Education) Regulations, 2021: at least 50% of credits
 * from the awarding institution (reg. 8(3)), credits valid for up to seven
 * years (8(7)), and only credits from 2021-22 onwards (6(11)). The seven-year
 * ceiling is repeated in the UGC UG/PG Regulations, 2025 (reg. 11).
 * Check both before changing a number here.
 */
export const creditTransferFaqs: { question: string; answer: string }[] = [
  {
    question: 'Is a credit transfer degree valid in India?',
    answer:
      'Yes. Credit transfer is legal in India, and UGC rules provide for it. The degree is valid when the university that awards it is recognized by the UGC and the programme had approval for your mode of study in your admission year. For distance and online study, that approval is the UGC-DEB entitlement. It is an ordinary degree of the awarding university. Credit transfer only changes how many papers you study there.',
  },
  {
    question: 'Is a credit transfer degree valid for Kerala PSC?',
    answer:
      'It is generally accepted where the notification asks for a degree from a recognized university. It is not accepted where the Special Rules or notification ask for a regular course of study and you finished by distance or online mode. The Kerala High Court confirmed this in January 2026. Read the qualification clause for your post before you enrol.',
  },
  {
    question: 'Is a credit transfer degree valid in the UAE?',
    answer:
      'It can be, but attestation and recognition are separate steps. Attestation confirms that your certificate is genuine. Whether the degree is accepted for a job or licence depends on the UAE authorities, the employer and how you studied. Check the requirement for your job before you enrol, and keep your old marksheets.',
  },
  {
    question: 'How many credits can I transfer to another university?',
    answer:
      'Under the UGC credit bank rules, at least 50% of the credits must be earned at the university that awards your degree. For a three-year degree, plan on studying about three semesters or more there, even if you passed more than that before. The receiving university decides the exact number after comparing your papers.',
  },
  {
    question: 'How old can my credits be?',
    answer:
      'Credits in the Academic Bank of Credits stay valid for up to seven years, and a university can set a shorter period. The bank covers only credits earned from the 2021-22 academic year onwards. Older papers are not in it, so whether they count depends on the receiving university’s own rules. Get that decision in writing.',
  },
  {
    question: 'What are the credit transfer fees in Kerala?',
    answer:
      'There is no single fee, because it depends on the university, the programme and how many papers remain. The total normally covers tuition, registration, examination and certificate charges. Our first assessment is free, and you get the full fee in writing before you pay anything.',
  },
  {
    question: 'Can I complete a discontinued B.Tech through credit transfer?',
    answer:
      'Not by distance or online mode, because the UGC does not permit engineering degrees in those modes. If you are still within your university’s time limit, ask about rejoining or clearing your pending papers. If you hold a diploma or B.Sc, lateral entry may be open to you. Some of your papers may also count towards a BCA or B.Sc, if the university allows it.',
  },
  {
    question: 'Can I do a credit transfer degree online in Kerala?',
    answer:
      'Yes, for programmes a university is approved to run by online or distance mode, such as B.Com, BBA, BA or BCA, if it accepts your earlier papers. Check that the programme has UGC-DEB entitlement for the session you join. Engineering is not allowed in either mode.',
  },
  {
    question: 'Can I transfer diploma credits to a degree?',
    answer:
      'A completed three-year diploma normally leads to lateral entry, where you join the second year on the strength of the whole qualification. That is different from credit transfer, which compares passed papers one by one. If your diploma is unfinished, ask the university whether it will count any of it.',
  },
  {
    question: 'Can I finish my degree in one sitting or six months?',
    answer:
      'No. A recognized university has to teach and examine you for the papers that remain, and at least half the credits under the credit bank rules must come from it. Treat any offer of a full degree in one sitting, or a backdated certificate, as a warning sign.',
  },
  {
    question: 'Can I transfer credits with backlog or failed papers?',
    answer:
      'Yes, but only the papers you passed can count. A failed or uncleared paper carries no credit, so you study that subject again in the new programme. If you have only one or two backlogs, clearing them at your old university may be quicker.',
  },
  {
    question: 'How do I choose a credit transfer institute in Kerala?',
    answer:
      'An institute or agency can only guide you, because the university decides which credits it accepts and awards the degree. Before paying, ask for the university name, the programme, its approval for your session, the papers accepted and the full fee, all in writing. Avoid anyone who promises guaranteed acceptance or a degree without exams.',
  },
  {
    question: 'Is credit transfer the same as an inter-college transfer?',
    answer:
      'No. An inter-college transfer moves a current student between colleges of the same university. Credit transfer is for a move to a different university, which accepts papers you have already passed so you do not repeat them.',
  },
  {
    question: 'My old college has closed or lost my records. Can I still transfer?',
    answer:
      'Usually, if the affiliating university still holds your results. The university, not the college, issues duplicate marksheets and migration certificates. Bring whatever you have and we will tell you what to request.',
  },
]
