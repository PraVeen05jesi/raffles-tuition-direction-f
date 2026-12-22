import { Approach } from './components/Approach'
import { Bar } from './components/Bar'
import { Courses } from './components/Courses'
import { Culture } from './components/Culture'
import { Enquiry } from './components/Enquiry'
import { Facts } from './components/Facts'
import { Faq } from './components/Faq'
import { Fees } from './components/Fees'
import { Hero } from './components/Hero'
import { SkipLink } from './components/SkipLink'
import { Teachers } from './components/Teachers'
import { Timetable } from './components/Timetable'
import { Voices } from './components/Voices'
import { VowelBand } from './components/VowelBand'

export function App() {
  return (
    <>
      <SkipLink />
      <Bar />
      <main id="top">
        <Hero />
        <Facts />
        <VowelBand />
        <Approach />
        <Courses />
        <Timetable />
        <Culture />
        <Teachers />
        <Voices />
        <Fees />
        <Faq />
      </main>
      <Enquiry />
    </>
  )
}
