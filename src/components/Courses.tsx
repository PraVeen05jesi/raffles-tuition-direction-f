import { SITE, type CourseItem } from '../content/site'
import { gsap } from '../motion/gsap'
import { revealSectionHead } from '../motion/sectionHead'
import { useReveal } from '../motion/useReveal'

function CourseColumn({ course }: { course: CourseItem }) {
  return (
    <article className="course">
      <p className="course__lvl">{course.level}</p>
      <p className="course__en">{course.tag}</p>
      <h3>{course.name}</h3>
      {/* OPEN-6: period this rate covers is unconfirmed */}
      <p className="course__p">
        <b>{course.price}</b> <s>{course.struck}</s>
      </p>
      <p className="course__s">{course.meta}</p>
      <ul>
        {course.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  )
}

export function Courses() {
  const ref = useReveal<HTMLElement>((root, self) => {
    revealSectionHead(root, self)

    // M13: each course column reveals at top 85%
    const cols = self.selector ? (self.selector('.course') as HTMLElement[]) : []
    cols.forEach((col) => {
      const lvl = col.querySelector('.course__lvl')
      const price = col.querySelector('.course__p')
      const listItems = Array.from(col.querySelectorAll('li'))
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: col,
          start: 'top 85%',
          once: true,
          invalidateOnRefresh: true,
        },
      })
      if (lvl) {
        tl.from(lvl, { y: 12, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0)
      }
      if (price) {
        tl.from(price, { opacity: 0, scale: 0.98, duration: 0.6, ease: 'power3.out' }, 0.1)
      }
      if (listItems.length) {
        tl.fromTo(
          listItems,
          { '--rule-sx': 0, opacity: 0 },
          { '--rule-sx': 1, opacity: 1, duration: 0.45, ease: 'power2.out', stagger: 0.04 },
          0.16,
        )
      }
    })
  })

  return (
    <section className="sec sec--field" id="courses" ref={ref}>
      <div className="shell">
        <div className="sh">
          <div>
            <span className="en">{SITE.courses.eyebrow}</span>
            <h2 data-split="">{SITE.courses.heading}</h2>
          </div>
          <p>{SITE.courses.lede}</p>
        </div>
        <div className="courses">
          {SITE.courses.items.map((course) => (
            <CourseColumn key={course.level} course={course} />
          ))}
        </div>
      </div>
    </section>
  )
}
