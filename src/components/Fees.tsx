import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { revealSectionHead } from '../motion/sectionHead'
import { useReveal } from '../motion/useReveal'

export function Fees() {
  const ref = useReveal<HTMLElement>((root, self) => {
    revealSectionHead(root, self)

    const plan = root.querySelector('.plan')
    const planCells = self.selector ? (self.selector('.plan > div') as HTMLElement[]) : []
    const policyRows = self.selector ? (self.selector('.policy > div') as HTMLElement[]) : []
    if (!plan) return

    // M18: plan cells and policy rows staggered independently
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: plan,
        start: 'top 85%',
        once: true,
        invalidateOnRefresh: true,
      },
    })
    if (planCells.length) {
      tl.from(
        planCells.flatMap((c) => Array.from(c.children)),
        { opacity: 0, y: 8, duration: 0.45, ease: 'power2.out', stagger: 0.06 },
        0,
      )
    }
    if (policyRows.length) {
      tl.fromTo(
        policyRows,
        { '--rule-sx': 0 },
        { '--rule-sx': 1, duration: 0.5, ease: 'power2.out', stagger: 0.05 },
        0.1,
      )
      tl.from(
        policyRows.flatMap((r) => Array.from(r.children)),
        { opacity: 0, y: 6, duration: 0.45, ease: 'power2.out', stagger: 0.03 },
        0.14,
      )
    }
  })

  return (
    <section className="sec sec--field" id="fees" ref={ref}>
      <div className="shell">
        <div className="sh">
          <div>
            <span className="en">{SITE.fees.eyebrow}</span>
            <h2 data-split="">{SITE.fees.heading}</h2>
          </div>
          <p>{SITE.fees.lede}</p>
        </div>
        <div className="plan">
          {SITE.fees.plan.map((item) => (
            <div key={item.head}>
              <b>{item.head}</b>
              <span>{item.note}</span>
            </div>
          ))}
        </div>
        <div className="policy">
          {SITE.fees.policy.map((row) => (
            <div key={row.num}>
              <i>{row.num}</i>
              <span>{row.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
