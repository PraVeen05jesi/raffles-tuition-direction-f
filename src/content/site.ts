import logoUrl from '../assets/logo.png'
import teacherRajamohan from '../assets/teacher-rajamohan-marudhan.jpg'
import teacherRajamohan240 from '../assets/teacher-rajamohan-marudhan-240.jpg'
import teacherRajamohanWebp240 from '../assets/teacher-rajamohan-marudhan-240.webp'
import teacherRajamohanWebp360 from '../assets/teacher-rajamohan-marudhan-360.webp'
import teacherSuganthi from '../assets/teacher-suganthi-angelin-mary.jpg'
import teacherSuganthi240 from '../assets/teacher-suganthi-angelin-mary-240.jpg'
import teacherSuganthiWebp240 from '../assets/teacher-suganthi-angelin-mary-240.webp'
import teacherSuganthiWebp360 from '../assets/teacher-suganthi-angelin-mary-360.webp'
import teacherPriya from '../assets/teacher-priya-devi.jpg'
import teacherPriya240 from '../assets/teacher-priya-devi-240.jpg'
import teacherPriyaWebp240 from '../assets/teacher-priya-devi-240.webp'
import teacherPriyaWebp360 from '../assets/teacher-priya-devi-360.webp'
import teacherKarthik from '../assets/teacher-karthik-rajan.jpg'
import teacherKarthik240 from '../assets/teacher-karthik-rajan-240.jpg'
import teacherKarthikWebp240 from '../assets/teacher-karthik-rajan-240.webp'
import teacherKarthikWebp360 from '../assets/teacher-karthik-rajan-360.webp'
import teacherLakshmi from '../assets/teacher-lakshmi-krishnan.jpg'
import teacherLakshmi240 from '../assets/teacher-lakshmi-krishnan-240.jpg'
import teacherLakshmiWebp240 from '../assets/teacher-lakshmi-krishnan-240.webp'
import teacherLakshmiWebp360 from '../assets/teacher-lakshmi-krishnan-360.webp'
import { SITE_FACTS } from '../siteFacts'

export interface FactItem {
  numeral: string
  word: string
  label: string
}

export interface ApproachItem {
  head: string
  tag: string
  body: string
}

export interface CourseItem {
  level: string
  tag: string
  name: string
  price: string
  struck: string
  meta: string
  items: readonly string[]
}

export interface TimetableRow {
  time: string
  name: string
  note: string
  isBreak?: boolean
}

export interface TeacherItem {
  name: string
  role: string
  image: string
  image240: string
  webp240: string
  webp360: string
}

export interface VoiceItem {
  quote: string
  who: string
  context: string
}

export interface PlanItem {
  head: string
  note: string
}

export interface PolicyItem {
  num: string
  text: string
}

export const SHOW_DESIGN_LABEL = true // OPEN-5 / 11.3: set false before public launch

export const SITE = {
  brand: {
    name: SITE_FACTS.name,
    homeAriaLabel: `${SITE_FACTS.name}, home`,
    logo: logoUrl,
  },
  contact: {
    // OPEN-4: see PHONE_DISPLAY_PLACEHOLDER in src/siteFacts.ts
    phoneDisplay: SITE_FACTS.telephone,
    phoneHref: SITE_FACTS.telephoneHref,
    // OPEN-5: see EMAIL_PLACEHOLDER in src/siteFacts.ts
    email: SITE_FACTS.email,
    addressLine1: SITE_FACTS.address.streetAddress,
    addressLine2: `${SITE_FACTS.address.addressLocality} ${SITE_FACTS.address.postalCode}`,
    hours: SITE_FACTS.openingHours.display,
  },
  nav: [
    { label: 'Courses', href: '#courses' },
    { label: 'Timetable', href: '#timetable' },
    { label: 'Teachers', href: '#teachers' },
    { label: 'Fees', href: '#fees' },
  ],
  hero: {
    mark: 'ழ',
    kicker: 'Welcome · MOE & Cambridge · Singapore',
    headline: 'Tamil first.',
    subline: 'Tamil tuition in Singapore, Primary and Secondary',
    lede: 'At Raffles Tuition Centre, we believe that every child has the potential to excel when given the right guidance, environment, and support. Established in Singapore, our centre is dedicated to providing high-quality tuition aligned with both MOE and Cambridge curricula.',
    primaryCta: { label: 'Enquire about a place', href: '#enquire' },
    secondaryCta: { label: 'See the Saturday', href: '#timetable' },
    asideHead: 'Five students in a class.',
    asideCaption: 'The size of the room, and the reason every child is read.',
  },
  facts: [
    { numeral: '5', word: 'Five', label: 'Students per class' },
    { numeral: '10', word: 'Ten', label: 'Lessons per course' },
    { numeral: '90', word: 'Ninety', label: 'Minutes a lesson' },
    { numeral: '10:00', word: 'Saturdays', label: 'From ten in the morning' },
  ] satisfies FactItem[],
  vowels: {
    captionTa: 'உயிர் எழுத்து',
    captionEn: 'The twelve vowels',
    ariaLabel: 'The twelve Tamil vowels',
    letters: ['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'ஊ', 'எ', 'ஏ', 'ஐ', 'ஒ', 'ஓ', 'ஔ'],
  },
  approach: {
    eyebrow: 'Our Approach',
    heading: 'What every lesson does.',
    lede: 'Our goal is not only to help students achieve excellent results, but also to instill confidence, critical thinking, and a love for learning that will benefit them for life.',
    items: [
      {
        head: 'Taught to the syllabus',
        tag: 'Curriculum',
        body: 'Lessons are carefully crafted in line with the Ministry of Education (MOE) and Cambridge syllabus.',
      },
      {
        head: 'Five to a class',
        tag: 'Class size',
        body: 'Ensuring every student receives personal attention.',
      },
      {
        head: 'One step at a time',
        tag: 'Method',
        body: 'Simplifying difficult topics into easy-to-understand concepts.',
      },
      {
        head: 'Ready for the paper',
        tag: 'Exams',
        body: 'Focused preparation with past-year papers, mock tests, and proven answering techniques.',
      },
      {
        head: 'The language and its roots',
        tag: 'Culture',
        body: 'For Tamil tuition, we not only teach the language but also promote cultural appreciation.',
      },
    ] satisfies ApproachItem[],
  },
  courses: {
    eyebrow: 'Our Courses',
    heading: 'Two programmes, one subject.',
    lede: 'Both are taught in small groups and aligned to the MOE syllabus and the Cambridge curriculum. Primary covers PSLE preparation; Secondary covers O-Level and IGCSE.',
    items: [
      {
        level: 'Primary',
        tag: 'PSLE preparation',
        name: SITE_FACTS.courses[0].name,
        // OPEN-6: see FEE_PERIOD_PLACEHOLDER in src/siteFacts.ts
        price: SITE_FACTS.courses[0].priceDisplay,
        struck: SITE_FACTS.courses[0].struckDisplay,
        meta: '10 lessons · 90 minutes each · 5 students',
        items: SITE_FACTS.courses[0].teaches,
      },
      {
        level: 'Secondary',
        tag: 'O-Level & IGCSE',
        name: SITE_FACTS.courses[1].name,
        // OPEN-6: see FEE_PERIOD_PLACEHOLDER in src/siteFacts.ts
        price: SITE_FACTS.courses[1].priceDisplay,
        struck: SITE_FACTS.courses[1].struckDisplay,
        meta: '10 lessons · 90 minutes each · 5 students',
        items: SITE_FACTS.courses[1].teaches,
      },
    ] satisfies CourseItem[],
  },
  timetable: {
    eyebrow: 'Every Saturday',
    heading: 'One Saturday, start to finish.',
    lede: 'All classes run on Saturdays at 7 Hindoo Road. A parent can drop a Primary child at ten and a Secondary child at half past eleven, and collect both in the afternoon.',
    rows: [
      { time: '10:00 – 11:30', name: 'Primary', note: 'MOE Tamil' },
      { time: '11:30 – 13:00', name: 'Secondary', note: 'O-Level / IGCSE Tamil' },
      { time: '13:00 – 14:00', name: 'Lunch', note: 'Break between classes', isBreak: true },
      { time: '14:00 – 15:30', name: 'Junior College', note: 'A-Level / IB Tamil' },
      { time: '15:30 – 17:00', name: 'Practice', note: 'Additional practice and revision' },
    ] satisfies TimetableRow[],
  },
  culture: {
    eyebrow: 'Language & Cultural Roots',
    heading: 'A language, not a subject.',
    body: 'For Tamil tuition, we not only teach the language but also promote cultural appreciation. It is one of the five things every lesson is built on, and the reason the class is taught as a language rather than a subject.',
  },
  teachers: {
    eyebrow: 'Your teachers',
    heading: 'Who will teach your child.',
    lede: 'Our tutors are experienced, passionate, and dedicated educators who have successfully guided students across different levels. They bring both subject expertise and a nurturing approach to ensure every child learns effectively and enjoys the process.',
    items: [
      {
        name: 'Rajamohan Marudhan',
        role: 'Tamil Teacher',
        image: teacherRajamohan,
        image240: teacherRajamohan240,
        webp240: teacherRajamohanWebp240,
        webp360: teacherRajamohanWebp360,
      },
      {
        name: 'Suganthi Angelin Mary',
        role: 'Tamil Teacher',
        image: teacherSuganthi,
        image240: teacherSuganthi240,
        webp240: teacherSuganthiWebp240,
        webp360: teacherSuganthiWebp360,
      },
      {
        name: 'Priya Devi',
        role: 'Mathematics Teacher',
        image: teacherPriya,
        image240: teacherPriya240,
        webp240: teacherPriyaWebp240,
        webp360: teacherPriyaWebp360,
      },
      {
        name: 'Karthik Rajan',
        role: 'Science Teacher',
        image: teacherKarthik,
        image240: teacherKarthik240,
        webp240: teacherKarthikWebp240,
        webp360: teacherKarthikWebp360,
      },
      {
        name: 'Lakshmi Krishnan',
        role: 'English Teacher',
        image: teacherLakshmi,
        image240: teacherLakshmi240,
        webp240: teacherLakshmiWebp240,
        webp360: teacherLakshmiWebp360,
      },
    ] satisfies TeacherItem[],
  },
  voices: {
    eyebrow: 'Student feedback',
    heading: 'In their own words.',
    lede: 'Six remarks from the parents and students who sit in these classes.',
    items: [
      {
        quote:
          'My daughter used to struggle with Tamil composition and oral. After just a few months in this programme, she not only improved her grades but also became more confident in speaking Tamil at home. The small group classes really helped her get personalised attention.',
        who: 'Parent of a P6 student',
        context: 'PSLE Tamil · Central, Singapore',
      },
      {
        quote:
          'The teacher explained grammar and essay writing in a way that finally made sense to me. The past-year paper practice was very helpful. I went from borderline passes to a solid B within a term.',
        who: 'Secondary 3 student',
        context: 'O-Level Tamil · Central, Singapore',
      },
      {
        quote:
          'My son always had difficulty expressing his ideas in writing. This programme gave him step-by-step methods for planning and writing stories. Now, his school teacher has praised his composition writing, and his confidence has grown so much.',
        who: 'Parent of a Primary 5 student',
        context: 'Central, Singapore',
      },
      {
        quote:
          'The comprehension strategies I learnt here really improved my scores. I now know exactly how to identify key points and structure my answers.',
        who: 'Secondary 4 student',
        context: 'IGCSE English',
      },
      {
        quote:
          'My daughter used to panic whenever she saw word problems. Here, she learnt model-drawing and other problem-solving strategies. She actually enjoys solving Maths questions now.',
        who: 'Parent of a Primary 6 student',
        context: 'PSLE Maths',
      },
      {
        quote:
          'Before joining, I was constantly failing my Algebra. The teacher broke down every step clearly and gave me lots of practice with exam questions. I passed with a B, my best grade in years.',
        who: 'Secondary 3 student',
        context: 'O-Level Maths',
      },
    ] satisfies VoiceItem[],
  },
  fees: {
    eyebrow: 'Fees',
    heading: 'Nothing locked in.',
    lede: 'One month is paid at enrolment, the rest month by month, and a week’s notice is all it takes to stop.',
    plan: [
      { head: 'Month one', note: 'Paid at enrolment' },
      { head: 'Then monthly', note: 'Topped up as you go' },
      { head: 'Stop', note: 'One week’s notice' },
    ] satisfies PlanItem[],
    policy: [
      {
        num: '01',
        text: 'Parents are required to pay one month’s tuition fees upfront at the time of enrolment.',
      },
      {
        num: '02',
        text: 'Subsequent fees can be topped up on a monthly basis.',
      },
      {
        num: '03',
        text: 'There is no long-term commitment – parents may choose to discontinue at any time.',
      },
      {
        num: '04',
        text: 'To terminate tuition, simply notify the centre at least 1 week in advance.',
      },
    ] satisfies PolicyItem[],
  },
  enquiry: {
    eyebrow: 'Visit us',
    heading: 'Come and see a Saturday.',
    lede: 'Tell us your child’s level and the exam they are preparing for, and we will reply with the class that fits.',
    labels: {
      campus: 'Campus',
      contact: 'Contact',
      classes: 'Classes',
      name: 'Parent’s name',
      phone: 'Phone or email',
      level: 'Child’s level',
      message: 'What would you like to ask?',
      submit: 'Send enquiry',
    },
    levels: [
      'Primary (MOE Tamil)',
      'Secondary (O-Level / IGCSE)',
      'Junior College (A-Level / IB)',
      'Not sure yet',
    ],
    privacy: SITE_FACTS.privacyNote,
    privacyPolicyUrl: SITE_FACTS.privacyPolicyUrl,
    legalLeft: 'Raffles Tuition Pte Ltd © 2026. All rights reserved.',
    legalRight: 'Design direction F · English copy',
  },
  fallback: {
    message:
      'The page failed to load fully. Please call us or visit us on Saturday and we will be glad to help.',
  },
} as const
