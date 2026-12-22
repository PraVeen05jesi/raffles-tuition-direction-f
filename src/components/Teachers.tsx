import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { revealSectionHead } from '../motion/sectionHead'
import { useReveal } from '../motion/useReveal'

const PORTRAIT_SIZES =
  '(max-width: 600px) 45vw, (max-width: 820px) 30vw, (max-width: 1280px) 18vw, 215px'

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
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${teacher.webp240} 240w, ${teacher.webp360} 360w`}
                    sizes={PORTRAIT_SIZES}
                  />
                  <img
                    src={teacher.image}
                    srcSet={`${teacher.image240} 240w, ${teacher.image} 360w`}
                    sizes={PORTRAIT_SIZES}
                    alt=""
                    width={360}
                    height={360}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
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
