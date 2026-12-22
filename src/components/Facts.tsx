import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { useReveal } from '../motion/useReveal'

export function Facts() {
  const ref = useReveal<HTMLElement>((root, self) => {
    const cells = self.selector ? (self.selector('.fact') as HTMLElement[]) : []
    if (!cells.length) return
    gsap.from(cells.flatMap((c) => Array.from(c.children)), {
      opacity: 0,
      y: 8,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.03,
      scrollTrigger: {
        trigger: root,
        start: 'top 88%',
        once: true,
        invalidateOnRefresh: true,
      },
    })
  })

  return (
    <section className="facts" aria-label="At a glance" ref={ref}>
      <div className="shell">
        <div className="facts__grid">
          {SITE.facts.map((fact) => (
            <div className="fact" key={fact.numeral}>
              <span className="fact__n">{fact.numeral}</span>
              <span className="fact__word">{fact.word}</span>
              <span className="fact__en">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
