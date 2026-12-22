import { useRef } from 'react'
import { SITE } from '../content/site'
import { gsap, ScrollTrigger, useGSAP } from '../motion/gsap'
import { splitLines } from '../motion/splitLines'
import { Lotus } from './Lotus'

export function Culture() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!root.current) return
      let active = true
      let mm: gsap.MatchMedia | undefined

      document.fonts.ready.then(() => {
        if (!active || !root.current) return
        const el = root.current

        mm = gsap.matchMedia()
        // M15: pin only above 820px and with motion enabled
        mm.add('(min-width: 821px) and (prefers-reduced-motion: no-preference)', () => {
          const h2 = el.querySelector<HTMLElement>('h2')
          const restore = h2 ? splitLines(h2) : () => {}
          const lines = el.querySelectorAll('.line__in')
          const eyebrow = el.querySelector('.en')
          const body = el.querySelector('p')
          const lotus = el.querySelector('svg')

          const ctx = gsap.context((self) => {
            self.add(() => {
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: el,
                  start: 'top top',
                  end: '+=80%',
                  scrub: 0.6,
                  pin: true,
                  invalidateOnRefresh: true,
                },
              })
              if (lotus) {
                tl.fromTo(
                  lotus,
                  { rotation: -8, scale: 0.96, transformOrigin: '50% 60%' },
                  { rotation: 8, scale: 1, ease: 'none', duration: 1 },
                  0,
                )
              }
              if (eyebrow) {
                tl.from(eyebrow, { opacity: 0, y: 10, duration: 0.25, ease: 'power2.out' }, 0.3)
              }
              if (lines.length) {
                tl.from(lines, { yPercent: 100, duration: 0.3, ease: 'power3.out', stagger: 0.05 }, 0.3)
              }
              if (body) {
                tl.from(body, { opacity: 0, y: 12, duration: 0.3, ease: 'power2.out' }, 0.36)
              }
            })
          }, el)

          ScrollTrigger.refresh()
          return () => {
            ctx.revert()
            restore()
          }
        })

        // Below 821px: no pin, gentle one-shot reveal
        mm.add('(max-width: 820px) and (prefers-reduced-motion: no-preference)', () => {
          const h2 = el.querySelector<HTMLElement>('h2')
          const restore = h2 ? splitLines(h2) : () => {}
          const lines = el.querySelectorAll('.line__in')
          const eyebrow = el.querySelector('.en')
          const body = el.querySelector('p')

          const ctx = gsap.context((self) => {
            self.add(() => {
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: el,
                  start: 'top 85%',
                  once: true,
                  invalidateOnRefresh: true,
                },
              })
              if (eyebrow) {
                tl.from(eyebrow, { opacity: 0, y: 8, duration: 0.45, ease: 'power2.out' }, 0)
              }
              if (lines.length) {
                tl.from(lines, { yPercent: 100, duration: 0.85, ease: 'power3.out' }, 0.06)
              }
              if (body) {
                tl.from(body, { opacity: 0, y: 10, duration: 0.55, ease: 'power2.out' }, 0.14)
              }
            })
          }, el)

          ScrollTrigger.refresh()
          return () => {
            ctx.revert()
            restore()
          }
        })
      })

      return () => {
        active = false
        mm?.revert()
      }
    },
    { scope: root },
  )

  return (
    <section className="culture" ref={root}>
      <div className="shell culture__in">
        <div>
          <span className="en">{SITE.culture.eyebrow}</span>
          <h2 data-split="">{SITE.culture.heading}</h2>
          <p>{SITE.culture.body}</p>
        </div>
        <Lotus />
      </div>
    </section>
  )
}
