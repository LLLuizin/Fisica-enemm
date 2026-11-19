import React, { useState, useRef } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import { useRaf, fmt } from './hooks.js'

function Crianca({ x, y, cor, kg }) {
  const s = 0.75 + kg / 160
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x="-12" y="-44" width="24" height="34" rx="7" fill={cor} stroke="#1b2a41" strokeWidth="3.5" />
      <circle cx="0" cy="-58" r="11" fill="#e9b88a" stroke="#1b2a41" strokeWidth="3.5" />
      <text y="-20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#f5efe0">{kg}</text>
    </g>
  )
}

export default function Gangorra() {
  const [mA, setMA] = useState(40)
  const [dA, setDA] = useState(2)
  const [mB, setMB] = useState(25)
  const [dB, setDB] = useState(3)
  const tA = mA * 10 * dA
  const tB = mB * 10 * dB
  const net = tB - tA
  const eq = Math.abs(net) < 1
  const ang = Math.max(-13, Math.min(13, net / 25))
  const [a, setA] = useState(0)
  const vel = useRef(0)
  useRaf((dt) => {
    const k = 60, c = 7
    vel.current += (k * (ang - a) - c * vel.current) * dt
    setA((x) => x + vel.current * dt)
  }, true)
  const u = 90 // px por metro

  return (
    <SimFrame
      titulo="torque e alavanca · gangorra"
      dica="Torque = força × braço (perpendicular). Equilíbrio de rotação: soma dos torques horários = soma dos anti-horários. Quanto mais longe do pivô, menos força você precisa: é assim que funcionam chave de roda, alicate e carrinho de mão."
      controles={
        <>
          <Slider label="Criança A: massa" value={mA} min={10} max={80} step={1} unit="kg" color="#d94f30" onChange={setMA} />
          <Slider label="Criança A: distância do centro" value={dA} min={0.5} max={3.2} step={0.1} unit="m" color="#d94f30" onChange={setDA} />
          <Slider label="Criança B: massa" value={mB} min={10} max={80} step={1} unit="kg" color="#2a7f9e" onChange={setMB} />
          <Slider label="Criança B: distância do centro" value={dB} min={0.5} max={3.2} step={0.1} unit="m" color="#2a7f9e" onChange={setDB} />
        </>
      }
      leitura={
        <>
          <Valor label="Torque de A = P·d" v={fmt(tA, 0)} unit="N·m" />
          <Valor label="Torque de B = P·d" v={fmt(tB, 0)} unit="N·m" />
          <p className="mt-2 text-lg font-extrabold" style={{ color: eq ? '#2f7d5b' : '#d94f30' }}>
            {eq ? 'EQUILÍBRIO! Torques iguais.' : net > 0 ? 'B desce (torque maior)' : 'A desce (torque maior)'}
          </p>
          <p className="mt-1 text-xs">Truque do ENEM: a massa menor equilibra a maior se ficar mais longe do pivô: m₁·d₁ = m₂·d₂.</p>
        </>
      }
    >
      <svg viewBox="0 0 800 300" className="w-full bg-[#cfe8f3]">
        <rect y="262" width="800" height="40" fill="#5fa86b" />
        <polygon points="400,226 360,266 440,266" fill="#8c8c8c" stroke="#1b2a41" strokeWidth="4" />
        <g transform={`rotate(${a} 400 226)`}>
          <rect x="70" y="218" width="660" height="16" rx="4" fill="#c28d5a" stroke="#1b2a41" strokeWidth="4" />
          {[-3, -2, -1, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={400 + k * u} y1="234" x2={400 + k * u} y2="246" stroke="#1b2a41" strokeWidth="3" />
              <text x={400 + k * u - 10} y="264" className="font-mao" fontSize="18" fill="#1b2a41" transform={`rotate(${-a} ${400 + k * u} 255)`}>{Math.abs(k)}m</text>
            </g>
          ))}
          <g transform={`rotate(${-a} ${400 - dA * u} 218)`}><Crianca x={400 - dA * u} y={218} cor="#d94f30" kg={mA} /></g>
          <g transform={`rotate(${-a} ${400 + dB * u} 218)`}><Crianca x={400 + dB * u} y={218} cor="#2a7f9e" kg={mB} /></g>
        </g>
        <circle cx="400" cy="226" r="7" fill="#f6d743" stroke="#1b2a41" strokeWidth="3" />
      </svg>
    </SimFrame>
  )
}
