import React, { useState, useRef } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import Tabs from '../components/Tabs.jsx'
import { useRaf, fmt } from './hooks.js'

function Onda() {
  const [f, setF] = useState(2)
  const [lam, setLam] = useState(1.5)
  const [t, setT] = useState(0)
  useRaf((dt) => setT((x) => x + dt), true)
  const v = lam * f
  const pxM = 70
  const A = 55
  const k = (2 * Math.PI) / lam
  const w = 2 * Math.PI * f
  let d = ''
  for (let i = 0; i <= 560; i += 4) {
    const x = i / pxM
    const y = 110 - A * Math.sin(k * x - w * t * 0.25)
    d += (i === 0 ? 'M' : 'L') + (40 + i) + ' ' + y.toFixed(1) + ' '
  }
  const x0 = 40 + ((((w * t * 0.25) / k) % lam) + lam) % lam * pxM
  return (
    <SimFrame
      titulo="onda mecânica · v = λ·f"
      dica="A velocidade da onda depende do MEIO (corda, ar, água). Se você aumenta a frequência e o meio é o mesmo, o comprimento de onda diminui."
      controles={
        <>
          <Slider label="Frequência f" value={f} min={0.5} max={6} step={0.1} unit="Hz" onChange={setF} />
          <Slider label="Comprimento de onda λ" value={lam} min={0.5} max={3} step={0.1} unit="m" onChange={setLam} />
        </>
      }
      leitura={
        <>
          <Valor label="Período T = 1/f" v={fmt(1 / f, 2)} unit="s" />
          <Valor label="Velocidade v = λ·f" v={fmt(v, 2)} unit="m/s" destaque />
          <Valor label="Amplitude" v="mais energia" unit="" />
          <p className="mt-2 text-xs">Amplitude está ligada à ENERGIA (som mais forte, luz mais intensa); frequência está ligada à ALTURA do som ou à COR da luz.</p>
        </>
      }
    >
      <svg viewBox="0 0 640 220" className="w-full bg-[#cfe8f3]">
        <line x1="40" y1="110" x2="600" y2="110" stroke="#1b2a41" strokeWidth="1.5" strokeDasharray="5 5" opacity=".5" />
        <path d={d} fill="none" stroke="#2a7f9e" strokeWidth="5" strokeLinecap="round" />
        <line x1={40 + 0} y1="196" x2={40 + lam * pxM} y2="196" stroke="#d94f30" strokeWidth="3" />
        <text x={40 + (lam * pxM) / 2 - 12} y="214" className="font-mao" fontSize="22" fill="#d94f30">λ</text>
        <circle cx={x0 + 0} cy="110" r="0" />
        <circle cx="320" cy={110 - A * Math.sin(k * ((320 - 40) / pxM) - w * t * 0.25)} r="9" fill="#d94f30" stroke="#1b2a41" strokeWidth="3" />
        <text x="334" y="26" className="font-mao" fontSize="21" fill="#1b2a41">a bolinha só sobe e desce: a onda transporta energia, não matéria</text>
      </svg>
    </SimFrame>
  )
}

function Doppler() {
  const C = 340
  const [vs, setVs] = useState(80)
  const f0 = 600
  const fontes = useRef({ x: 40, last: 0, onda: [] })
  const [, force] = useState(0)
  const px = 1.1 // px por (m/s * s)

  useRaf((dt) => {
    const s = fontes.current
    s.last += dt
    s.x += vs * px * dt * 1.6
    const dtEmit = 0.22
    if (s.last >= dtEmit) { s.last = 0; s.onda.push({ x: s.x, r: 0 }) }
    s.onda.forEach((o) => (o.r += C * px * dt * 1.6))
    s.onda = s.onda.filter((o) => o.r < 520)
    if (s.x > 640) { s.x = -20; s.onda = [] }
    force((n) => n + 1)
  }, true)

  const s = fontes.current
  const fFrente = f0 * (C / (C - vs))
  const fTras = f0 * (C / (C + vs))
  return (
    <SimFrame
      titulo="efeito doppler · ambulância"
      dica="Quem está na frente recebe as frentes de onda mais 'apertadas' (frequência maior, som mais agudo). Atrás, mais espaçadas (som mais grave)."
      controles={<Slider label="Velocidade da ambulância" value={vs} min={0} max={200} step={5} unit="m/s" onChange={setVs} />}
      leitura={
        <>
          <Valor label="Frequência emitida" v={f0} unit="Hz" />
          <Valor label="Quem está na frente ouve" v={fmt(fFrente, 0)} unit="Hz ↑" destaque />
          <Valor label="Quem está atrás ouve" v={fmt(fTras, 0)} unit="Hz ↓" destaque />
          <p className="mt-2 text-xs">f′ = f · v_som / (v_som ∓ v_fonte). A frequência que a fonte emite NÃO muda: o que muda é a que chega a quem escuta. (Velocidade exagerada pra ver o efeito.)</p>
        </>
      }
    >
      <svg viewBox="0 0 640 220" className="w-full overflow-hidden bg-[#f9f3e3]">
        <rect y="150" width="640" height="70" fill="#3a4a63" />
        {s.onda.map((o, i) => (
          <circle key={i} cx={o.x} cy="130" r={o.r} fill="none" stroke="#2a7f9e" strokeWidth="2.5" opacity={Math.max(0.15, 1 - o.r / 520)} />
        ))}
        <g transform={`translate(${s.x - 32},110)`}>
          <rect x="0" y="12" width="64" height="24" rx="5" fill="#fff" stroke="#1b2a41" strokeWidth="3" />
          <rect x="34" y="0" width="22" height="14" fill="#cfe8f3" stroke="#1b2a41" strokeWidth="2.5" />
          <rect x="6" y="-4" width="14" height="8" fill="#d94f30" stroke="#1b2a41" strokeWidth="2" />
          <circle cx="14" cy="38" r="7" fill="#1b2a41" /><circle cx="50" cy="38" r="7" fill="#1b2a41" />
        </g>
        <g transform="translate(580,90)">
          <circle r="10" fill="#e9b88a" stroke="#1b2a41" strokeWidth="3" /><rect x="-9" y="12" width="18" height="30" fill="#2f7d5b" stroke="#1b2a41" strokeWidth="3" />
        </g>
        <g transform="translate(50,90)">
          <circle r="10" fill="#e9b88a" stroke="#1b2a41" strokeWidth="3" /><rect x="-9" y="12" width="18" height="30" fill="#d94f30" stroke="#1b2a41" strokeWidth="3" />
        </g>
        <text x="535" y="60" className="font-mao" fontSize="21" fill="#2f7d5b">som agudo</text>
        <text x="14" y="60" className="font-mao" fontSize="21" fill="#d94f30">som grave</text>
      </svg>
    </SimFrame>
  )
}

export default function Ondas() {
  return (
    <Tabs abas={['Onda na corda (v = λ·f)', 'Doppler (ambulância)']}>
      <Onda />
      <Doppler />
    </Tabs>
  )
}
