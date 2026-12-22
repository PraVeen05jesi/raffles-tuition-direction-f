import { SITE } from '../content/site'
import { gsap } from '../motion/gsap'
import { useReveal } from '../motion/useReveal'

export function VowelBand() {
  const ref = useReveal<HTMLDivElement>((root, self) => {
    const letters = self.selector ? (self.selector('.band__letters span') as HTMLElement[]) : []
    if (!letters.length) return
    // M10: twelve vowel letters staggered at 0.03s
    gsap.from(letters, {
      opacity: 0,
      y: 6,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.03,
      scrollTrigger: {
        trigger: root,
        start: 'top 92%',
        once: true,
        invalidateOnRefresh: true,
      },
    })
  })

  return (
    <div className="band" ref={ref}>
      <div className="shell band__in">
        <p className="band__cap">
          <span className="tas" lang="ta">
            {SITE.vowels.captionTa}
          </span>
          {SITE.vowels.captionEn}
        </p>
        <p className="band__letters" lang="ta" aria-label={SITE.vowels.ariaLabel}>
          {SITE.vowels.letters.map((letter) => (
            <span key={letter}>{letter}</span>
          ))}
        </p>
      </div>
    </div>
  )
}
