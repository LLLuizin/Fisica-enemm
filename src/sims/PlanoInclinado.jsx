import React, { useState, useRef } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import { useRaf, fmt } from './hooks.js'

const G = 10
const L = 440 // comprimento da rampa em px
const W = 64 // lado da caixa

function Seta({ x2, y2, cor, rotulo, dx = 6, dy = -6 }) {
  const len = Math.hypot(x2, y2)
  if (len < 6) return null
  return (
    <g>
      <line x1="0" y1="0" x2={x2} y2={y2} stroke={cor} strokeWidth="4" strokeLinecap="round" />
      <polygon
        points="0,-7 14,0 0,7"
        fill={cor}
        transform={`translate(${x2},${y2}) rotate(${(Math.atan2(y2, x2) * 180) / Math.PI})`}
      />
      <text x={x2 + dx} y={y2 + dy} fill={cor} fontSize="22" className="font-mao" fontWeight="700">{rotulo}</text>
    </g>
  )
}

export default function PlanoInclinado() {
  const [ang, setAng] = useState(30)
  const [m, setM] = useState(10)
  const [mu, setMu] = useState(0.2)
  const [s, setS] = useState(L - 120) // posição da caixa ao longo da rampa
  const vel = useRef(0)

  const th = (ang * Math.PI) / 180
  const P = m * G
  const Px = P * Math.sin(th)
  const Py = P * Math.cos(th)
  const Nn = Py
  const FatMax = mu * Nn
  const desliza = Px > FatMax
  const Fat = desliza ? FatMax : Px
  const a = desliza ? G * (Math.sin(th) - mu * Math.cos(th)) : 0

  useRaf((dt) => {
    if (!desliza) { vel.current = 0; return }
    vel.current += a * dt * 40 // 40 px por metro, acelera de forma visível
    setS((p) => {
      const n = p - vel.current * dt
      if (n <= 0) { vel.current = 0; return L - 120 }
      return n
    })
  }, true)

  const k = 0.55 // px por newton
  const cap = (f) => Math.min(Math.max(f * k, 0), 130)
  const A = { x: 50, y: 300 }
  const topY = A.y - L * Math.sin(th)
  const bx = A.x + L * Math.cos(th)

  return (
    <SimFrame
      titulo="plano inclinado · forças e atrito"
      dica="O peso se decompõe: Px (puxa pra baixo da rampa) = m·g·senθ e Py (aperta contra a rampa) = m·g·cosθ. Seno desliza, cosseno aperta."
      controles={
        <>
          <Slider label="Inclinação da rampa" value={ang} min={0} max={60} step={1} unit="°" onChange={(v) => { setAng(v); setS(L - 120); vel.current = 0 }} />
          <Slider label="Massa da caixa" value={m} min={2} max={40} step={1} unit="kg" onChange={setM} />
          <Slider label="Coeficiente de atrito (μ)" value={mu} min={0} max={1} step={0.05} onChange={(v) => { setMu(v); setS(L - 120); vel.current = 0 }} />
        </>
      }
      leitura={
        <>
          <Valor label="Peso P = m·g" v={fmt(P, 0)} unit="N" />
          <Valor label="Px = P·senθ" v={fmt(Px, 0)} unit="N" />
          <Valor label="N = Py = P·cosθ" v={fmt(Nn, 0)} unit="N" />
          <Valor label={desliza ? 'Atrito cinético μ·N' : 'Atrito estático (= Px)'} v={fmt(Fat, 0)} unit="N" />
          <Valor label="Aceleração" v={fmt(a, 2)} unit="m/s²" destaque />
          <p className="mt-2 font-extrabold" style={{ color: desliza ? '#d94f30' : '#2f7d5b' }}>
            {desliza ? 'Desliza: Px venceu o atrito.' : 'Fica parada: o atrito segura (Px ≤ μ·N).'}
          </p>
          <p className="mt-1 text-xs opacity-80">Dica: tire o atrito e veja que a aceleração vira g·senθ — a massa não aparece!</p>
        </>
      }
    >
      <svg viewBox="0 0 640 340" className="w-full bg-[#f9f3e3]">
        <polygon points={`${A.x},${A.y} ${bx},${A.y} ${bx},${topY}`} fill="#c9b48a" stroke="#1b2a41" strokeWidth="3" />
        <path d={`M ${A.x + 70} ${A.y} A 70 70 0 0 0 ${A.x + 70 * Math.cos(th)} ${A.y - 70 * Math.sin(th)}`} fill="none" stroke="#1b2a41" strokeWidth="2" />
        <text x={A.x + 82} y={A.y - 8} className="font-mao" fontSize="24" fill="#1b2a41">{ang}°</text>
        <line x1="0" y1={A.y} x2="640" y2={A.y} stroke="#1b2a41" strokeWidth="4" />
        <g transform={`translate(${A.x},${A.y}) rotate(${-ang})`}>
          <g transform={`translate(${s},0)`}>
            <rect x="0" y={-W} width={W} height={W} fill="#2a7f9e" stroke="#1b2a41" strokeWidth="3" />
            <text x={W / 2} y={-W / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="800" fill="#f5efe0">{m} kg</text>
            <g transform={`translate(${W / 2},${-W / 2})`}>
              {/* peso (vertical global) em coordenadas locais */}
              <Seta x2={-Math.sin(th) * cap(P)} y2={Math.cos(th) * cap(P)} cor="#1b2a41" rotulo="P" />
              <Seta x2={0} y2={-cap(Nn)} cor="#2f7d5b" rotulo="N" dx={8} dy={4} />
              <Seta x2={cap(Fat)} y2={0} cor="#d94f30" rotulo="Fat" dx={4} dy={-8} />
              <Seta x2={-cap(Px)} y2={0} cor="#e8a000" rotulo="Px" dx={-34} dy={-8} />
            </g>
          </g>
        </g>
      </svg>
    </SimFrame>
  )
}
