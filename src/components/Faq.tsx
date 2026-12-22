import { SITE_FACTS } from '../siteFacts'
import { gsap } from '../motion/gsap'
import { revealSectionHead } from '../motion/sectionHead'
import { useReveal } from '../motion/useReveal'

/**
 * Step 9 FAQ section driven strictly from SITE_FACTS.faq (FAQ_ITEMS_PLACEHOLDER).
 * Answers are intentionally TODO placeholders until supplied by the centre.
 * Do NOT add FAQPage JSON-LD until the real answers are confirmed and published.
 */
export function Faq() {
  const ref = useReveal<HTMLElement>((root, self) => {
    revealSectionHead(root, self)

    const items = self.selector ? (self.selector('.faq__i') as HTMLElement[]) : []
    if (!items.length) return
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: items[0],
        start: 'top 88%',
        once: true,
        invalidateOnRefresh: true,
      },
    })
    tl.fromTo(
      items,
      { '--rule-sx': 0 },
      { '--rule-sx': 1, duration: 0.5, ease: 'power2.out', stagger: 0.05 },
      0,
    )
    tl.from(
      items.flatMap((el) => Array.from(el.children)),
      { opacity: 0, y: 8, duration: 0.45, ease: 'power2.out', stagger: 0.03 },
      0.08,
    )
  })

  return (
    <section className="sec" id="faq" ref={ref}>
      <div className="shell">
        <div className="sh">
          <div>
            <span className="en">Questions</span>
            <h2 data-split="">Questions parents ask.</h2>
          </div>
          <p>
            TODO: Centre to supply confirmed answers below. Do not mark up as FAQPage until real
            answers replace the placeholders.
          </p>
        </div>
        <div className="faq">
          {SITE_FACTS.faq.map((item) => (
            <div className="faq__i" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
