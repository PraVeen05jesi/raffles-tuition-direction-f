// src/motion/splitLines.ts (DESIGN.md 7.4)
export function splitLines(el: HTMLElement): () => void {
  const original = el.dataset.origText ?? (el.textContent ?? '').trim().replace(/\s+/g, ' ')
  el.dataset.origText = original
  const words = original.split(/\s+/).filter(Boolean)
  if (!words.length) return () => {}

  el.setAttribute('aria-label', original)
  el.classList.add('split')
  el.textContent = ''

  const spans = words.map((w) => {
    const s = document.createElement('span')
    s.textContent = w + ' '
    s.style.display = 'inline-block'
    el.appendChild(s)
    return s
  })

  const rows = new Map<number, HTMLElement[]>()
  for (const s of spans) {
    const top = Math.round(s.offsetTop)
    const bucket = rows.get(top)
    if (bucket) {
      bucket.push(s)
    } else {
      rows.set(top, [s])
    }
  }

  el.textContent = ''
  for (const [, group] of [...rows.entries()].sort((a, b) => a[0] - b[0])) {
    const line = document.createElement('span')
    line.className = 'line'
    const inner = document.createElement('span')
    inner.className = 'line__in'
    inner.textContent = group.map((s) => (s.textContent ?? '').trim()).join(' ')
    line.appendChild(inner)
    el.appendChild(line)
  }

  return () => {
    el.classList.remove('split')
    el.removeAttribute('aria-label')
    el.textContent = original
  }
}
