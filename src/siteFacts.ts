// src/siteFacts.ts — Single source of truth for business facts, SEO, JSON-LD, FAQ, and privacy.
// RULE 0: Do not invent facts. Every unconfirmed client value ends in _PLACEHOLDER
// with a comment explaining what must be supplied or confirmed before public launch.

/** Unconfirmed production domain (OPEN-5 / DESIGN.md 11.2 #5: confirm whether this replaces rafflestuition.sg). */
export const DOMAIN_PLACEHOLDER = 'https://rafflestuition.sg'

/** Unconfirmed display phone (OPEN-4: live site displays +65 9001 2345 but tel: links dial +1 840 841 2569). */
export const PHONE_DISPLAY_PLACEHOLDER = '+65 9001 2345'

/** Unconfirmed tel: href (OPEN-4: see PHONE_DISPLAY_PLACEHOLDER). */
export const PHONE_HREF_PLACEHOLDER = 'tel:+6590012345'

/** Unconfirmed enquiry mailbox (OPEN-5: confirm hello@rafflestuition.sg receives parent enquiries). */
export const EMAIL_PLACEHOLDER = 'hello@rafflestuition.sg'

/** Unconfirmed fee billing period (OPEN-6: confirm whether $200/$300 buys 10 lessons or 1 month). */
export const FEE_PERIOD_PLACEHOLDER = 'UNCONFIRMED — priceValidUntil intentionally omitted'

/** Unconfirmed social profile URLs. Empty until client provides verified URLs; omitted from JSON-LD sameAs while empty. */
export const SOCIAL_URLS_PLACEHOLDER: readonly string[] = []

/** Unconfirmed teacher qualifications/credentials. Empty until client supplies verified credentials. */
export const TEACHER_CREDENTIALS_PLACEHOLDER: readonly {
  name: string
  credentials: string
}[] = []

/** Unconfirmed privacy policy wording. Replace with client-approved legal wording before public launch. */
export const PRIVACY_NOTE_PLACEHOLDER =
  'We use the name and number you give here only to reply about a place in class. We do not pass them to anyone else, and we do not add you to a mailing list.'

/** Unconfirmed privacy policy route (page does not exist yet — client must supply policy content). */
export const PRIVACY_POLICY_URL_PLACEHOLDER = '/privacy-policy'

/** Unconfirmed FAQ items. Do NOT mark up as FAQPage JSON-LD until client supplies real answers. */
export const FAQ_ITEMS_PLACEHOLDER: readonly {
  question: string
  answer: string
}[] = [
  {
    question: 'Does the $200 Primary or $300 Secondary fee cover ten lessons or one month?',
    answer: 'TODO: Centre to confirm billing period and undiscounted rates before launch.',
  },
  {
    question: 'How do I book a trial lesson or see a Saturday class?',
    answer: 'TODO: Centre to confirm whether trial classes are offered and how parents book.',
  },
  {
    question: 'Which exam syllabuses and school levels do you cover?',
    answer: 'TODO: Centre to confirm full breakdown of P1–P6, Sec 1–4, Higher Tamil, and JC/IB groups.',
  },
  {
    question: 'What happens if my child misses a Saturday lesson?',
    answer: 'TODO: Centre to supply make-up lesson and refund policy.',
  },
  {
    question: 'What are the qualifications and experience of the Tamil teachers?',
    answer: 'TODO: Centre to supply verified teacher credentials and years of experience.',
  },
  {
    question: 'Are worksheets and past-year exam papers included in the fee?',
    answer: 'TODO: Centre to confirm whether materials and mock papers carry any separate fee.',
  },
]

export const SITE_FACTS = {
  name: 'Raffles Tuition Centre',
  alternateName: 'Raffles Tuition Pte Ltd',
  domain: DOMAIN_PLACEHOLDER,
  logoPath: '/logo.png',
  ogImagePath: '/og-image.jpg',
  description:
    'Primary & Secondary Tamil tuition in Singapore (MOE & Cambridge), Saturdays at 7 Hindoo Road. 5 students per class. From $200.',
  telephone: PHONE_DISPLAY_PLACEHOLDER,
  telephoneHref: PHONE_HREF_PLACEHOLDER,
  email: EMAIL_PLACEHOLDER,
  address: {
    streetAddress: '7 Hindoo Road',
    addressLocality: 'Singapore',
    postalCode: '209108',
    addressCountry: 'SG',
  },
  areaServed: 'SG',
  openingHours: {
    dayOfWeek: 'Saturday',
    opens: '10:00',
    closes: '17:00',
    display: 'Saturdays, 10:00 – 17:00',
  },
  sameAs: SOCIAL_URLS_PLACEHOLDER,
  teacherCredentials: TEACHER_CREDENTIALS_PLACEHOLDER,
  feePeriodNote: FEE_PERIOD_PLACEHOLDER,
  privacyNote: PRIVACY_NOTE_PLACEHOLDER,
  privacyPolicyUrl: PRIVACY_POLICY_URL_PLACEHOLDER,
  faq: FAQ_ITEMS_PLACEHOLDER,
  seo: {
    lang: 'en-SG',
    ogLocale: 'en_SG',
    // 53 bytes (<= 58 required)
    title: 'Raffles Tuition: Primary & Secondary Tamil, Singapore',
    description:
      'Primary & Secondary Tamil tuition in Singapore (MOE & Cambridge), Saturdays at 7 Hindoo Road. 5 students per class. From $200.',
  },
  routes: ['/'] as const,
  courses: [
    {
      name: 'Tamil Tuition Primary (Singapore)',
      educationalLevel: 'Primary',
      price: '200',
      priceDisplay: '$200',
      struckDisplay: '$300',
      priceCurrency: 'SGD',
      url: `${DOMAIN_PLACEHOLDER}/#courses`,
      courseMode: 'onsite',
      startTime: '10:00',
      endTime: '11:30',
      byDay: 'https://schema.org/Saturday',
      maximumAttendeeCapacity: 5,
      teaches: [
        'Vocabulary Building & Sentence Construction',
        'Reading Comprehension & Oral Communication',
        'Composition Writing (Narrative & Situational)',
        'Practice with MOE Past-Year Papers',
      ],
    },
    {
      name: 'Tamil Tuition Secondary (Singapore)',
      educationalLevel: 'Secondary',
      price: '300',
      priceDisplay: '$300',
      struckDisplay: '$400',
      priceCurrency: 'SGD',
      url: `${DOMAIN_PLACEHOLDER}/#courses`,
      courseMode: 'onsite',
      startTime: '11:30',
      endTime: '13:00',
      byDay: 'https://schema.org/Saturday',
      maximumAttendeeCapacity: 5,
      teaches: [
        'Advanced Grammar & Vocabulary Development',
        'Comprehension & Critical Reading',
        'Essay Writing & Situational Tasks',
        'Oral Communication & Literature Appreciation',
        'Exam Preparation with Past-Year Papers',
      ],
    },
  ],
} as const
