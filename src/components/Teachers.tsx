import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { revealSectionHead } from '../motion/sectionHead'
import { useReveal } from '../motion/useReveal'

export function Teachers() {
  const ref = useReveal<HTMLElement>((root, self) => {
    revealSectionHead(root, self)

    const grid = root.querySelector('.tch')
    const figures = self.selector ? (self.selector('.tch figure') as HTMLElement[]) : []
    const imgs = self.selector ? (self.selector('.tch img') as HTMLElement[]) : []
    if (!grid || !figures.length) return

    // M16: teacher figures stagger in with subtle image scale settle
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: grid,
        start: 'top 85%',
        once: true,
        invalidateOnRefresh: true,
      },
    })
    tl.from(figures, { opacity: 0, y: 14, duration: 0.7, ease: 'power2.out', stagger: 0.07 }, 0)
    tl.from(imgs, { scale: 1.04, duration: 0.7, ease: 'power2.out', stagger: 0.07 }, 0)
  })

  return (
    <section className="sec sec--field" id="teachers" ref={ref}>
      <div className="shell">
        <div className="sh">
          <div>
            <span className="en">{SITE.teachers.eyebrow}</span>
            <h2 data-split="">{SITE.teachers.heading}</h2>
          </div>
          <p>{SITE.teachers.lede}</p>
        </div>
        <div className="tch">
          {SITE.teachers.items.map((teacher) => (
            <figure key={teacher.name}>
              <div className="tch__imgwrap">
                <img src={teacher.image} alt="" width={360} height={360} loading="lazy" />
              </div>
              <h3>{teacher.name}</h3>
              <p>{teacher.role}</p>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
