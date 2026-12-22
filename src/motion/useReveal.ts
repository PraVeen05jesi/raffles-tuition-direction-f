import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from './gsap'
import { splitLines } from './splitLines'

export type RevealBuilder<T extends HTMLElement> = (
  root: T,
  self: gsap.Context,
) => void | (() => void)

export function useReveal<T extends HTMLElement>(build: RevealBuilder<T>) {
  const root = useRef<T>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return

      let active = true
      let mm: gsap.MatchMedia | undefined

      document.fonts.ready.then(() => {
        if (!active || !root.current) return
        const target = root.current

        mm = gsap.matchMedia()
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const restores: Array<() => void> = []
          target.querySelectorAll<HTMLElement>('[data-split]').forEach((heading) => {
            restores.push(splitLines(heading))
          })

          // Always take context from the callback argument (AGENTS.md rule 2)
          let userCleanup: void | (() => void)
          const context = gsap.context((self) => {
            userCleanup = build(target, self)
          }, target)

          ScrollTrigger.refresh()

          return () => {
            userCleanup?.()
            context.revert()
            restores.forEach((fn) => fn())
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

  return root
}
