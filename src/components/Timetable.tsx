import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { revealSectionHead } from '../motion/sectionHead'
import { useReveal } from '../motion/useReveal'

export function Timetable() {
  const ref = useReveal<HTMLElement>((root, self) => {
    revealSectionHead(root, self)

    // M14: five timetable rows staggered from the first row
    const rows = self.selector ? (self.selector('.tt') as HTMLElement[]) : []
    if (!rows.length) return
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: rows[0],
        start: 'top 85%',
        once: true,
        invalidateOnRefresh: true,
      },
    })
    tl.fromTo(
      rows,
      { '--rule-sx': 0 },
      { '--rule-sx': 1, duration: 0.5, ease: 'power2.out', stagger: 0.05 },
      0,
    )
    tl.from(
      rows.flatMap((r) => Array.from(r.children)),
      { opacity: 0, duration: 0.45, ease: 'power2.out', stagger: 0.02 },
      0.08,
    )
  })

  return (
    <section className="sec" id="timetable" ref={ref}>
      <div className="shell">
        <div className="sh">
          <div>
            <span className="en">{SITE.timetable.eyebrow}</span>
            <h2 data-split="">{SITE.timetable.heading}</h2>
          </div>
          <p>{SITE.timetable.lede}</p>
        </div>
        {SITE.timetable.rows.map((row) => (
          <div className={row.isBreak ? 'tt tt--break' : 'tt'} key={row.time}>
            <time>{row.time}</time>
            <b>{row.name}</b>
            <span>{row.note}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
