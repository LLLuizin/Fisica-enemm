import { useEffect, useRef } from 'react'

export function useRaf(cb, active = true) {
  const ref = useRef(cb)
  ref.current = cb
  useEffect(() => {
    if (!active) return
    let id
    let last = performance.now()
    const loop = (t) => {
      const dt = Math.min((t - last) / 1000, 0.05)
      last = t
      ref.current(dt)
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [active])
}

/** converte coordenada do ponteiro para coordenada do viewBox do SVG */
export function svgPoint(svg, e) {
  const pt = svg.createSVGPoint()
  pt.x = e.clientX
  pt.y = e.clientY
  return pt.matrixTransform(svg.getScreenCTM().inverse())
}

export const fmt = (n, d = 1) =>
  Number(n).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })
