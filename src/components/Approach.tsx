import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { revealSectionHead } from '../motion/sectionHead'
import { useReveal } from '../motion/useReveal'

export function Approach() {
  const ref = useReveal<HTMLElement>((root, self) => {
    revealSectionHead(root, self)

    // M12: each approach item reveals independently
    const items = self.selector ? (self.selector('.app__i') as HTMLElement[]) : []
    items.forEach((item) => {
      const children = Array.from(item.children)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true,
          invalidateOnRefresh: true,
        },
      })
      tl.fromTo(
        item,
        { '--rule-sx': 0 },
        { '--rule-sx': 1, duration: 0.6, ease: 'power2.out' },
        0,
      )
      tl.from(
        children,
        { opacity: 0, y: 8, duration: 0.5, ease: 'power2.out', stagger: 0.06 },
        0.1,
      )
    })
  })

  return (
    <section className="sec" id="approach" ref={ref}>
      <div className="shell">
        <div className="sh">
          <div>
            <span className="en">{SITE.approach.eyebrow}</span>
            <h2 data-split="">{SITE.approach.heading}</h2>
          </div>
          <p>{SITE.approach.lede}</p>
        </div>
        <div className="app">
          {SITE.approach.items.map((item) => (
            <div className="app__i" key={item.head}>
              <p className="app__h">{item.head}</p>
              <p className="app__en">{item.tag}</p>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
