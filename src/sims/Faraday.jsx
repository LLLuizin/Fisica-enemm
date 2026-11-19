import React, { useRef, useState } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import { useRaf, svgPoint, fmt } from './hooks.js'

const CX = 400
const fluxo = (x) => Math.exp(-Math.pow((x - CX) / 95, 2))

export default function Faraday() {
  const [x, setX] = useState(130)
  const [N, setN] = useState(50)
  const [emf, setEmf] = useState(0)
  const [drag, setDrag] = useState(false)
  const svg = useRef(null)
  const last = useRef({ phi: fluxo(130), x: 130 })
  const xr = useRef(130)
  xr.current = x

  useRaf((dt) => {
    const phi = fluxo(xr.current)
    const dphi = (phi - last.current.phi) / Math.max(dt, 1e-3)
    last.current.phi = phi
    const e = -N * dphi * 0.05
    setEmf((p) => p * 0.7 + e * 0.3)
  }, true)

  const onMove = (e) => {
    if (!drag) return
    const p = svgPoint(svg.current, e)
    setX(Math.max(60, Math.min(740, p.x)))
  }
  const ang = Math.max(-60, Math.min(60, emf * 22))
  const brilho = Math.min(Math.abs(emf) / 2.2, 1)
  const sentido = Math.abs(emf) < 0.05 ? 'sem corrente' : emf > 0 ? 'corrente num sentido' : 'corrente no sentido oposto'

  return (
    <SimFrame
      titulo="indução eletromagnética · lei de faraday"
      dica="Só há corrente enquanto o fluxo magnético VARIA. Imã parado dentro da bobina: nada. Quanto mais rápido, mais tensão. Inverte o movimento: inverte a corrente (Lenz)."
      controles={
        <>
          <Slider label="Nº de espiras da bobina (N)" value={N} min={10} max={200} step={5} onChange={setN} />
          <p className="text-sm">Arraste o ímã (azul/vermelho) pra frente e pra trás pela bobina.</p>
        </>
      }
      leitura={
        <>
          <Valor label="Fem induzida ε = −N·ΔΦ/Δt" v={fmt(Math.abs(emf), 2)} unit="V (relativo)" destaque />
          <Valor label="Situação" v={sentido} unit="" />
          <p className="mt-2 text-xs">É o princípio do dínamo de bicicleta, das usinas hidrelétricas (turbina gira ímãs) e do carregador por indução.</p>
        </>
      }
    >
      <svg ref={svg} viewBox="0 0 800 300" className="w-full touch-none select-none bg-[#f9f3e3]" onPointerMove={onMove} onPointerUp={() => setDrag(false)} onPointerLeave={() => setDrag(false)}>
        {/* fios */}
        <path d={`M ${CX - 70} 190 V 250 H 140 `} fill="none" stroke="#1b2a41" strokeWidth="4" />
        <path d={`M ${CX + 70} 190 V 250 H 640`} fill="none" stroke="#1b2a41" strokeWidth="4" />
        {/* bobina */}
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} cx={CX - 56 + i * 14} cy="150" rx="16" ry="42" fill="none" stroke="#c28d5a" strokeWidth="5" />
        ))}
        {/* lâmpada */}
        <g transform="translate(140,250)">
          <circle r="20" fill="#f6d743" opacity={0.15 + brilho * 0.85} stroke="#1b2a41" strokeWidth="3" />
          <circle r="38" fill="#f6d743" opacity={brilho * 0.45} />
        </g>
        {/* galvanômetro */}
        <g transform="translate(640,235)">
          <path d="M-60 0 A 60 60 0 0 1 60 0 Z" fill="#f5efe0" stroke="#1b2a41" strokeWidth="3" />
          <line x1="0" y1="0" x2={52 * Math.sin((ang * Math.PI) / 180)} y2={-52 * Math.cos((ang * Math.PI) / 180)} stroke="#d94f30" strokeWidth="4" strokeLinecap="round" />
          <circle r="6" fill="#1b2a41" />
          <text x="-8" y="22" className="font-mao" fontSize="20" fill="#1b2a41">0</text>
        </g>
        {/* ímã */}
        <g transform={`translate(${x},150)`} style={{ cursor: 'grab' }} onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); setDrag(true) }}>
          <rect x="-50" y="-22" width="50" height="44" fill="#d94f30" stroke="#1b2a41" strokeWidth="3.5" />
          <rect x="0" y="-22" width="50" height="44" fill="#2a7f9e" stroke="#1b2a41" strokeWidth="3.5" />
          <text x="-34" y="8" fontWeight="800" fontSize="22" fill="#f5efe0">N</text>
          <text x="18" y="8" fontWeight="800" fontSize="22" fill="#f5efe0">S</text>
        </g>
      </svg>
    </SimFrame>
  )
}
