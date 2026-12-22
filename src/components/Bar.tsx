import { useRef } from 'react'
import { SITE } from '../content/site'
import { gsap, useGSAP } from '../motion/gsap'

export function Bar() {
  const headerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const bar = headerRef.current
      if (!bar) return
      const mm = gsap.matchMedia()
      // M21: reversible header condense on scroll past 24px
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const logo = bar.querySelector<HTMLImageElement>('.brand img')
        const tl = gsap.timeline({
          paused: true,
          defaults: { duration: 0.25, ease: 'power2.out' },
        })
        tl.to(bar, { backgroundColor: '#FFFFFF', borderBottomColor: 'rgba(31,36,46,.15)' }, 0)
        if (logo && window.innerWidth > 600) {
          tl.to(logo, { height: 34 }, 0)
        }

        gsap.context((self) => {
          self.add(() => {
            gsap.to({}, {
              scrollTrigger: {
                trigger: document.body,
                start: 'top -24',
                end: 'max',
                onEnter: () => tl.play(),
                onLeaveBack: () => tl.reverse(),
              },
            })
          })
        }, bar)

        return () => {
          tl.kill()
        }
      })
      return () => mm.revert()
    },
    { scope: headerRef },
  )

  return (
    <header className="bar" ref={headerRef}>
      <div className="shell bar__in">
        <a className="brand" href="#top" aria-label={SITE.brand.homeAriaLabel}>
          <img src={SITE.brand.logo} alt="" width={103} height={40} />
        </a>
        <nav className="nav" aria-label="Primary">
          {SITE.nav.map((item) => (
            <a key={item.href} href={item.href}>
              <span className="nl">{item.label}</span>
            </a>
          ))}
        </nav>
        {/* OPEN-4: confirm real phone number with centre before launch */}
        <a className="tel" href={SITE.contact.phoneHref}>
          {SITE.contact.phoneDisplay}
        </a>
      </div>
    </header>
  )
}
