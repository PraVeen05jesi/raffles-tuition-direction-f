import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { revealSectionHead } from '../motion/sectionHead'
import { useReveal } from '../motion/useReveal'

export function Voices() {
  const ref = useReveal<HTMLElement>((root, self) => {
    revealSectionHead(root, self)

    // M17: testimonial quotes reveal row/column pairs
    const quotes = self.selector ? (self.selector('.voice') as HTMLElement[]) : []
    quotes.forEach((quote, idx) => {
      const content = Array.from(quote.children)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: quote,
          start: 'top 85%',
          once: true,
          invalidateOnRefresh: true,
        },
        delay: (idx % 2) * 0.06,
      })
      tl.fromTo(
        quote,
        { '--rule-sx': 0 },
        { '--rule-sx': 1, duration: 0.55, ease: 'power2.out' },
        0,
      )
      tl.from(
        content,
        { opacity: 0, y: 10, duration: 0.6, ease: 'power2.out', stagger: 0.06 },
        0.08,
      )
    })
  })

  return (
    <section className="sec" id="voices" ref={ref}>
      <div className="shell">
        <div className="sh">
          <div>
            <span className="en">{SITE.voices.eyebrow}</span>
            <h2 data-split="">{SITE.voices.heading}</h2>
          </div>
          <p>{SITE.voices.lede}</p>
        </div>
        {/* OPEN-2: 40px horizontal blockquote inset reproduces F's UA margin; wait for client before setting margin:0 */}
        <div className="voices">
          {SITE.voices.items.map((item) => (
            <blockquote className="voice" key={item.quote.slice(0, 24)}>
              <p>{item.quote}</p>
              <footer>
                <b>{item.who}</b>
                {item.context}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
