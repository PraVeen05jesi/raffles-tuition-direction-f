import { gsap } from './gsap'

export function revealSectionHead(root: HTMLElement, self: gsap.Context) {
  const head = root.querySelector<HTMLElement>('.sh')
  if (!head) return
  const eyebrow = head.querySelector<HTMLElement>('.en')
  const lines = self.selector ? (self.selector('.sh .line__in') as HTMLElement[]) : []
  const lede = head.querySelector<HTMLElement>('p')

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: head,
      start: 'top 82%',
      once: true,
      invalidateOnRefresh: true,
    },
  })

  if (eyebrow) {
    tl.from(eyebrow, { opacity: 0, y: 10, duration: 0.45, ease: 'power2.out' }, 0)
  }
  if (lines.length) {
    tl.from(
      lines,
      { yPercent: 100, duration: 0.85, ease: 'power3.out', stagger: 0.07 },
      0.06,
    )
  }
  if (lede) {
    tl.from(lede, { opacity: 0, y: 12, duration: 0.6, ease: 'power2.out' }, 0.12)
  }
}
