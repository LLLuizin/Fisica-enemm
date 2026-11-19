import React, { useRef, useState } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import { useRaf, svgPoint, fmt } from './hooks.js'

const G = 10
const GROUND = 330
const PX_M = 8 // px por metro horizontal
const PY_M = 9 // px por metro vertical
const M = 400 // kg do carrinho

const h = (x) => 15 + 9 * Math.cos(0.075 * x) + 3 * Math.cos(0.2 * x + 1)
const dh = (x) => -9 * 0.075 * Math.sin(0.075 * x) - 3 * 0.2 * Math.sin(0.2 * x + 1)

export default function MontanhaRussa() {
  const [atrito, setAtrito] = useState(0)
  const [x, setX] = useState(2)
  const [v, setV] = useState(0)
  const [drag, setDrag] = useState(false)
  const svg = useRef(null)
  const h0 = useRef(h(2)) // altura de partida (referência da energia inicial)
  const E0 = useRef(M * G * h(2))

  useRaf((dt) => {
    if (drag) return
    let xx = x, vv = v
    const n = 6
    for (let i = 0; i < n; i++) {
      const d = dt / n
      const slope = dh(xx)
      const phi = Math.atan(slope)
      const acc = -G * Math.sin(phi) - atrito * vv * 2
      vv += acc * d
      xx += vv * Math.cos(phi) * d
      if (xx < 1) { xx = 1; vv = Math.abs(vv) * 0.4 }
      if (xx > 99) { xx = 99; vv = -Math.abs(vv) * 0.4 }
    }
    setX(xx); setV(vv)
  }, true)

  const hh = h(x)
  const Ep = M * G * hh
  const Ec = 0.5 * M * v * v * (1 + Math.pow(dh(x), 2)) // v é velocidade ao longo da curva (aprox.)
  const speed = Math.abs(v)
  const Ec2 = 0.5 * M * speed * speed
  const Em = Ep + Ec2
  const solta = (px) => { setX(Math.min(99, Math.max(1, px))); setV(0); E0.current = M * G * h(Math.min(99, Math.max(1, px))); h0.current = h(Math.min(99, Math.max(1, px))) }

  const onMove = (e) => {
    if (!drag) return
    const p = svgPoint(svg.current, e)
    solta(p.x / PX_M)
  }

  let d = `M 0 ${GROUND - h(0) * PY_M}`
  for (let i = 1; i <= 100; i++) d += ` L ${i * PX_M} ${GROUND - h(i) * PY_M}`
  const phiDeg = (Math.atan(dh(x)) * 180) / Math.PI
  const bar = (val, max) => Math.max(0, Math.min(1, val / max)) * 120
  const maxE = M * G * 28

  return (
    <SimFrame
      titulo="montanha-russa · conservação da energia"
      dica="Arraste o carrinho para outro ponto e solte. Onde ele está mais alto, sobra energia potencial; no vale, tudo vira cinética."
      controles={
        <>
          <Slider label="Atrito / resistência do ar" value={atrito} min={0} max={0.25} step={0.01} onChange={setAtrito} />
          <button className="btn" onClick={() => solta(2)}>Voltar ao topo</button>
        </>
      }
      leitura={
        <>
          <Valor label="Altura" v={fmt(hh)} unit="m" />
          <Valor label="Velocidade" v={fmt(speed)} unit="m/s" />
          <Valor label="Ep = m·g·h" v={fmt(Ep / 1000, 0)} unit="kJ" />
          <Valor label="Ec = m·v²/2" v={fmt(Ec2 / 1000, 0)} unit="kJ" />
          <Valor label="Em = Ep + Ec" v={fmt(Em / 1000, 0)} unit="kJ" destaque />
          <p className="mt-2 text-xs">{atrito === 0 ? 'Sem atrito: a energia mecânica NÃO muda. Só troca de forma.' : 'Com atrito: parte da energia vira calor, e Em diminui.'}</p>
        </>
      }
    >
      <svg
        ref={svg}
        viewBox="0 0 800 345"
        className="w-full touch-none select-none bg-[#cfe8f3]"
        onPointerMove={onMove}
        onPointerUp={() => setDrag(false)}
        onPointerLeave={() => setDrag(false)}
      >
        <rect y={GROUND} width="800" height="20" fill="#5fa86b" />
        <path d={d + ` L 800 ${GROUND} L 0 ${GROUND} Z`} fill="#e7d9b7" opacity=".7" />
        <path d={d} fill="none" stroke="#1b2a41" strokeWidth="5" strokeLinejoin="round" />
        {Array.from({ length: 33 }, (_, i) => i * 3).map((i) => (
          <line key={i} x1={i * PX_M} y1={GROUND - h(i) * PY_M} x2={i * PX_M} y2={GROUND} stroke="#1b2a41" strokeWidth="1.5" opacity=".35" />
        ))}
        <line x1="0" y1={GROUND - h0.current * PY_M} x2="800" y2={GROUND - h0.current * PY_M} stroke="#d94f30" strokeDasharray="6 6" strokeWidth="1.5" />
        <text x="640" y={GROUND - h0.current * PY_M - 6} className="font-mao" fontSize="20" fill="#d94f30">nível de partida</text>
        {/* carrinho */}
        <g transform={`translate(${x * PX_M},${GROUND - hh * PY_M}) rotate(${-phiDeg})`} style={{ cursor: 'grab' }} onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); setDrag(true) }}>
          <rect x="-20" y="-24" width="40" height="18" rx="5" fill="#d94f30" stroke="#1b2a41" strokeWidth="3" />
          <circle cx="-11" cy="-5" r="6" fill="#1b2a41" /><circle cx="11" cy="-5" r="6" fill="#1b2a41" />
          <circle cx="0" cy="-32" r="7" fill="#e9b88a" stroke="#1b2a41" strokeWidth="2.5" />
        </g>
        {/* barras de energia */}
        <g transform="translate(18,18)">
          <rect x="-8" y="-10" width="180" height="108" fill="#f5efe0" stroke="#1b2a41" strokeWidth="2.5" />
          {[['Ep', Ep, '#2a7f9e'], ['Ec', Ec2, '#d94f30'], ['Em', Em, '#2f7d5b']].map(([n, val, c], i) => (
            <g key={n} transform={`translate(0,${i * 30})`}>
              <text y="16" fontSize="16" fontWeight="800" fill="#1b2a41">{n}</text>
              <rect x="32" y="2" width="130" height="18" fill="none" stroke="#1b2a41" strokeWidth="2" />
              <rect x="35" y="5" width={Math.max(0, bar(val, maxE) * 0.95)} height="12" fill={c} />
            </g>
          ))}
        </g>
      </svg>
    </SimFrame>
  )
}
