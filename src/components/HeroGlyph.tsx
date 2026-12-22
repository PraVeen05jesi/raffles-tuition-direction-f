import { useEffect, useRef, useState } from 'react'
import { GlyphStatic } from './GlyphStatic'

interface NetworkInformation {
  saveData?: boolean
  effectiveType?: string
}

function shouldSkipWebGL(): boolean {
  const nav = navigator as Navigator & { connection?: NetworkInformation }
  if (nav.connection?.saveData) return true
  const eff = nav.connection?.effectiveType
  if (eff === '2g' || eff === 'slow-2g') return true
  return false
}

function canUseWebGL(): boolean {
  try {
    const test = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (test.getContext('webgl2') || test.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export function HeroGlyph({ box }: { box: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [useWebGL, setUseWebGL] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (shouldSkipWebGL()) return
    if (!canUseWebGL()) return

    let dispose: (() => void) | undefined
    let cancelled = false

    import('./glyphWebGL')
      .then(({ mountGlyph }) => {
        if (cancelled || !ref.current) return
        dispose = mountGlyph(ref.current)
        setUseWebGL(true)
      })
      .catch(() => {
        /* keep static SVG fallback */
      })

    return () => {
      cancelled = true
      dispose?.()
    }
  }, [box])

  return (
    <div
      className="hero__wm"
      aria-hidden="true"
      ref={ref}
      style={{ width: box, height: box }}
    >
      {!useWebGL && <GlyphStatic />}
    </div>
  )
}
