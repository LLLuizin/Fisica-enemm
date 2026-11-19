import React, { useState } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import { useRaf, fmt } from './hooks.js'

const A = 230
const CX = 300
const CY = 150

function solveE(M, e) {
  let E = M
  for (let i = 0; i < 12; i++) E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E))
  return E
}

export default function Kepler() {
  const [e, setE] = useState(0.55)
  const [M, setM] = useState(0)
  const [vel, setVel] = useState(1)
  useRaf((dt) => setM((m) => (m + dt * 0.9 * vel) % (Math.PI * 2)), true)

  const b = A * Math.sqrt(1 - e * e)
  const fx = CX + A * e
  const pos = (m) => {
    const E = solveE(((m % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), e)
    return [CX + A * Math.cos(E), CY + b * Math.sin(E)]
  }
  const [px, py] = pos(M)
  const r = Math.hypot(px - fx, py - CY)
  const rMin = A * (1 - e)
  const wedge = []
  const dtM = (Math.PI * 2) / 8
  for (let i = 0; i <= 20; i++) wedge.push(pos(M - (dtM * (20 - i)) / 20))
  let area = 0
  const poly = [[fx, CY], ...wedge]
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i]
    const [x2, y2] = poly[(i + 1) % poly.length]
    area += x1 * y2 - x2 * y1
  }
  area = Math.abs(area) / 2
  const frac = area / (Math.PI * A * b)
  const vRel = rMin / r // v ∝ 1/r na vizinhança do periélio (aprox. qualitativa)

  return (
    <SimFrame
      titulo="leis de kepler · órbitas elípticas"
      dica="2ª lei: o planeta varre áreas iguais em tempos iguais. Perto do Sol a sombra amarela fica 'larga e curta'; longe, 'estreita e comprida', mas com a MESMA área."
      controles={
        <>
          <Slider label="Excentricidade da órbita (e)" value={e} min={0} max={0.8} step={0.01} onChange={setE} />
          <Slider label="Velocidade da animação" value={vel} min={0.2} max={2.5} step={0.1} unit="×" onChange={setVel} />
        </>
      }
      leitura={
        <>
          <Valor label="Distância ao Sol" v={fmt(r / A, 2)} unit="× semi-eixo" />
          <Valor label="Velocidade relativa" v={fmt(vRel, 2)} unit="× (periélio = 1 no máx.)" />
          <Valor label="Área varrida em 1/8 do período" v={fmt(frac * 100, 1)} unit="% da órbita" destaque />
          <p className="mt-2 text-xs">Mova a excentricidade: a área varrida em 1/8 do período será sempre 12,5%. Perto do Sol o planeta é mais rápido porque a força gravitacional (∝ 1/d²) é maior.</p>
        </>
      }
    >
      <svg viewBox="0 0 600 300" className="w-full bg-[#14213a]">
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={(i * 97) % 600} cy={(i * 53) % 300} r={(i % 3) * 0.6 + 0.6} fill="#f5efe0" opacity=".6" />
        ))}
        <ellipse cx={CX} cy={CY} rx={A} ry={b} fill="none" stroke="#f5efe0" strokeWidth="2" strokeDasharray="4 6" opacity=".7" />
        <polygon points={poly.map((p) => p.join(',')).join(' ')} fill="#f6d743" opacity=".75" stroke="#f6d743" />
        <circle cx={fx} cy={CY} r="16" fill="#f6d743" stroke="#e8a000" strokeWidth="4" />
        <circle cx={px} cy={py} r="9" fill="#2a7f9e" stroke="#f5efe0" strokeWidth="2.5" />
        <path d={`M ${px - 5} ${py - 3} q 5 -4 10 1`} stroke="#2f7d5b" strokeWidth="3" fill="none" />
        <text x={fx + 22} y={CY - 18} className="font-mao" fontSize="22" fill="#f6d743">Sol (foco)</text>
      </svg>
    </SimFrame>
  )
}
