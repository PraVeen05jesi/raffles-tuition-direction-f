// src/components/glyphWebGL.ts — the sole Three.js module (DESIGN.md section 8)
// OPEN-8: deletable in three edits (DESIGN.md 8.8) to save ~128 KB gzip.
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Mesh,
  ExtrudeGeometry,
  Shape,
  MeshBasicMaterial,
  MathUtils,
} from 'three'
import { GLYPH_ZH_PATH } from '../content/glyph'

function parseGlyphShapes(d: string): Shape[] {
  const contours: Shape[] = []
  const tokens = d.match(/[MLHVCQZmlhvcqz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? []
  let i = 0
  let cmd = ''
  let cx = 0
  let cy = 0
  let sx = 0
  let sy = 0
  let current: Shape | null = null

  const next = () => parseFloat(tokens[i++])

  while (i < tokens.length) {
    if (/^[MLHVCQZmlhvcqz]$/.test(tokens[i])) {
      cmd = tokens[i++]
      if (cmd === 'Z' || cmd === 'z') {
        if (current) {
          current.closePath()
          cx = sx
          cy = sy
        }
        continue
      }
    }
    switch (cmd) {
      case 'M': {
        current = new Shape()
        contours.push(current)
        cx = sx = next()
        cy = sy = next()
        current.moveTo(cx, cy)
        cmd = 'L'
        break
      }
      case 'L': {
        cx = next()
        cy = next()
        current?.lineTo(cx, cy)
        break
      }
      case 'H': {
        cx = next()
        current?.lineTo(cx, cy)
        break
      }
      case 'V': {
        cy = next()
        current?.lineTo(cx, cy)
        break
      }
      case 'Q': {
        const qx = next()
        const qy = next()
        cx = next()
        cy = next()
        current?.quadraticCurveTo(qx, qy, cx, cy)
        break
      }
      case 'C': {
        const c1x = next()
        const c1y = next()
        const c2x = next()
        const c2y = next()
        cx = next()
        cy = next()
        current?.bezierCurveTo(c1x, c1y, c2x, c2y, cx, cy)
        break
      }
      default:
        i++
        break
    }
  }

  // Assign inner counter holes (e.g. U+0BB4 contour index 2 inside contour index 1)
  if (contours.length >= 3) {
    const outer = contours[1]
    for (let k = 2; k < contours.length; k++) {
      outer.holes.push(contours[k])
    }
    return [contours[0], outer]
  }
  return contours
}

function createGlyphGeometry(): ExtrudeGeometry {
  const shapes = parseGlyphShapes(GLYPH_ZH_PATH)
  const glyphHeight = 922 // 559 - (-363) in font em units
  const geometry = new ExtrudeGeometry(shapes, {
    depth: 0.18 * glyphHeight,
    bevelEnabled: false,
    curveSegments: 12,
  })
  geometry.computeBoundingBox()
  const bb = geometry.boundingBox
  if (bb) {
    const cx = (bb.min.x + bb.max.x) / 2
    const cy = (bb.min.y + bb.max.y) / 2
    const cz = (bb.min.z + bb.max.z) / 2
    geometry.translate(-cx, -cy, -cz)
  }
  return geometry
}

export function mountGlyph(container: HTMLElement): () => void {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.pointerEvents = 'none'

  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })

  const scene = new Scene()
  const camera = new PerspectiveCamera(38, 1, 1, 2000)
  camera.position.set(0, 0, 900)

  let geometry = createGlyphGeometry()
  const baseOpacity = () => (window.innerWidth <= 820 ? 0.05 : 0.08)
  let material = new MeshBasicMaterial({
    color: 0xffffff,
  })
  let mesh = new Mesh(geometry, material)
  scene.add(mesh)

  const hero = container.closest('.hero') as HTMLElement | null
  let isHidden = document.visibilityState === 'hidden'
  let isVisible = true
  let lastProgress = -1
  let lastSize = 0
  let resizeTimer: number | undefined
  let postTweenTimer: number | undefined

  function getProgress(): number {
    if (!hero) return 0
    const rect = hero.getBoundingClientRect()
    if (rect.height <= 0) return 0
    return MathUtils.clamp(-rect.top / rect.height, 0, 1)
  }

  function applyTransform(progress: number) {
    mesh.rotation.y = MathUtils.lerp(-0.28, 0.28, progress)
    mesh.rotation.x = MathUtils.lerp(0.06, -0.04, progress)
  }

  function renderOnce(progress = getProgress(), force = false) {
    if (isHidden || !isVisible) return
    if (!force && progress === lastProgress) return
    lastProgress = progress
    applyTransform(progress)
    renderer.render(scene, camera)
  }

  function fitBox(forceRender = false) {
    // Size from layout clientWidth (ignores M08 CSS scale transform), falling back to clamp(280px, 42vw, 560px)
    const size = Math.max(
      1,
      Math.round(container.clientWidth || Math.min(560, Math.max(280, window.innerWidth * 0.42))),
    )
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    if (!forceRender && size === lastSize && renderer.getPixelRatio() === dpr) return
    lastSize = size

    renderer.setPixelRatio(dpr)
    renderer.setSize(size, size, false)
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`
    canvas.style.opacity = String(baseOpacity())

    geometry.computeBoundingBox()
    const bb = geometry.boundingBox
    if (bb) {
      const h = bb.max.y - bb.min.y
      const w = bb.max.x - bb.min.x
      const visibleHeight = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z
      const scale = (visibleHeight * 0.92) / Math.max(h, w, 1)
      mesh.scale.set(scale, scale, scale)
    }

    camera.aspect = 1
    camera.updateProjectionMatrix()
    renderOnce(getProgress(), true)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (!entry) return
      isVisible = entry.isIntersecting
      if (isVisible && !isHidden) {
        renderOnce(getProgress())
      }
    },
    { rootMargin: '0px', threshold: 0 },
  )

  const onScroll = () => {
    if (!isVisible || isHidden) return
    renderOnce(getProgress())
  }

  const onResize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => fitBox(false), 150)
  }

  const onVisibility = () => {
    isHidden = document.visibilityState === 'hidden'
    if (!isHidden && isVisible) renderOnce(getProgress(), true)
  }

  const onContextLost = (e: Event) => {
    e.preventDefault()
  }

  const onContextRestored = () => {
    scene.remove(mesh)
    geometry.dispose()
    material.dispose()
    geometry = createGlyphGeometry()
    material = new MeshBasicMaterial({
      color: 0xffffff,
    })
    mesh = new Mesh(geometry, material)
    scene.add(mesh)
    fitBox(true)
  }

  container.appendChild(canvas)
  observer.observe(container)
  fitBox(true)
  // Re-check box size after M08 entrance tween (1.2s + 0.2s delay) completes
  postTweenTimer = window.setTimeout(() => fitBox(false), 1500)

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  canvas.addEventListener('webglcontextlost', onContextLost)
  canvas.addEventListener('webglcontextrestored', onContextRestored)

  return () => {
    window.clearTimeout(resizeTimer)
    window.clearTimeout(postTweenTimer)
    observer.disconnect()
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    document.removeEventListener('visibilitychange', onVisibility)
    canvas.removeEventListener('webglcontextlost', onContextLost)
    canvas.removeEventListener('webglcontextrestored', onContextRestored)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
    canvas.remove()
  }
}
