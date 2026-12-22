import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { useReveal } from '../motion/useReveal'
import { ErrorBoundary } from './ErrorBoundary'
import { GlyphStatic } from './GlyphStatic'
import { HeroGlyph } from './HeroGlyph'

export function Hero() {
  const heroRef = useReveal<HTMLElement>((root, self) => {
    const kicker = root.querySelector('.hero__kick')
    const h1Lines = self.selector ? (self.selector('h1 .disp .line__in') as HTMLElement[]) : []
    const subline = root.querySelector('h1 .en')
    const lede = root.querySelector('.hero__lede')
    const buttons = self.selector ? (self.selector('.acts > a') as HTMLElement[]) : []
    const aside = root.querySelector<HTMLElement>('.hero__aside')
    const asideText = self.selector ? (self.selector('.hero__aside > *') as HTMLElement[]) : []
    const wm = root.querySelector('.hero__wm')

    // M01-M08 load sequence
    if (kicker) {
      gsap.from(kicker, { opacity: 0, y: 8, duration: 0.5, delay: 0.1, ease: 'power2.out' })
    }
    if (h1Lines.length) {
      gsap.from(h1Lines, {
        yPercent: 100,
        duration: 0.9,
        delay: 0.15,
        ease: 'power3.out',
        stagger: 0.07,
      })
    }
    if (wm) {
      gsap.from(wm, { opacity: 0, scale: 0.96, duration: 1.2, delay: 0.2, ease: 'power2.out' })
    }
    if (subline) {
      gsap.from(subline, { opacity: 0, y: 10, duration: 0.55, delay: 0.45, ease: 'power2.out' })
    }
    if (lede) {
      gsap.from(lede, { opacity: 0, y: 12, duration: 0.7, delay: 0.55, ease: 'power2.out' })
    }
    if (buttons.length) {
      gsap.from(buttons, {
        opacity: 0,
        y: 10,
        duration: 0.6,
        delay: 0.65,
        ease: 'power2.out',
        stagger: 0.05,
      })
    }
    if (aside) {
      gsap.fromTo(
        aside,
        { '--rule-sy': 0 },
        { '--rule-sy': 1, duration: 0.8, delay: 0.7, ease: 'power2.inOut' },
      )
    }
    if (asideText.length) {
      gsap.from(asideText, {
        opacity: 0,
        y: 10,
        duration: 0.55,
        delay: 0.85,
        ease: 'power2.out',
        stagger: 0.08,
      })
    }
  })

  return (
    <section className="hero" ref={heroRef}>
      <ErrorBoundary
        fallback={
          <div className="hero__wm" aria-hidden="true">
            <GlyphStatic />
          </div>
        }
      >
        <HeroGlyph box="clamp(280px,42vw,560px)" />
      </ErrorBoundary>
      <div className="shell hero__in">
        <div>
          <p className="hero__kick">
            <span className="mk" lang="ta" aria-hidden="true">
              {SITE.hero.mark}
            </span>{' '}
            {SITE.hero.kicker}
          </p>
          <h1>
            <span className="disp" data-split="">
              {SITE.hero.headline}
            </span>
            <span className="en">{SITE.hero.subline}</span>
          </h1>
          <p className="hero__lede">{SITE.hero.lede}</p>
          <div className="acts">
            <a className="btn" href={SITE.hero.primaryCta.href}>
              {SITE.hero.primaryCta.label}
            </a>
            <a className="ghost" href={SITE.hero.secondaryCta.href}>
              {SITE.hero.secondaryCta.label}
            </a>
          </div>
        </div>
        <div className="hero__aside">
          <p>{SITE.hero.asideHead}</p>
          <span>{SITE.hero.asideCaption}</span>
        </div>
      </div>
    </section>
  )
}
