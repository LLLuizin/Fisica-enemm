import React, { useState } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import { useRaf, fmt } from './hooks.js'

const MASSA = 70 // kg do ocupante
export default function Airbag() {
  const [kmh, setKmh] = useState(72)
  const [dt, setDt] = useState(0.1)
  const [t, setT] = useState(null)
  const v = kmh / 3.6
  const p = MASSA * v
  const F = p / dt
  const peso = MASSA * 10
  const vezes = F / peso

  // animação: aproximação (0..1) e depois compressão proporcional ao tempo de parada
  const aprox = 0.9
  useRaf((d) => setT((x) => (x === null ? x : x + d)), t !== null && t < aprox + 1.2)

  let prog = 0 // 0 = longe, 1 = parado
  let fase = 'esperando'
  if (t !== null) {
    if (t < aprox) { prog = 0; fase = 'aproximando' }
    else {
      const k = Math.min((t - aprox) / 0.35, 1) // câmera lenta
      prog = k
      fase = k < 1 ? 'impacto (câmera lenta)' : 'parou'
    }
  }
  const sofre = t !== null && t >= aprox
  const crush = 90 * Math.min(1, dt / 0.5) // espaço de parada visual
  const carLeft = t === null ? -40 : t < aprox ? -40 + (t / aprox) * 300 : 260
  const dummyX = carLeft + 130 + (sofre ? prog * crush : 0)
  const cor = vezes > 25 ? '#d94f30' : vezes > 10 ? '#e8a000' : '#2f7d5b'

  return (
    <SimFrame
      titulo="impulso e quantidade de movimento · airbag"
      dica="O impulso (F·Δt) é o mesmo: a pessoa precisa perder toda a quantidade de movimento. Se Δt aumenta, F diminui. Airbag, cinto, capacete e colchão de salto fazem isso."
      controles={
        <>
          <Slider label="Velocidade do carro" value={kmh} min={20} max={120} step={1} unit="km/h" onChange={(x) => { setKmh(x); setT(null) }} />
          <Slider label="Tempo de parada Δt" value={dt} min={0.02} max={0.6} step={0.01} unit="s" onChange={(x) => { setDt(x); setT(null) }} />
          <div className="flex gap-2">
            <button className="btn" onClick={() => { setDt(0.05); setT(0) }}>Sem airbag (50 ms)</button>
            <button className="btn bg-white" onClick={() => { setDt(0.4); setT(0) }}>Com airbag (400 ms)</button>
          </div>
        </>
      }
      leitura={
        <>
          <Valor label="Massa do ocupante" v={MASSA} unit="kg" />
          <Valor label="Q = m·v (a perder)" v={fmt(p, 0)} unit="kg·m/s" />
          <Valor label="F média = Δp / Δt" v={fmt(F, 0)} unit="N" destaque />
          <Valor label="Isso equivale a" v={fmt(vezes, 0) + '×'} unit="o peso dele" />
          <p className="mt-2 font-extrabold" style={{ color: cor }}>
            {vezes > 25 ? 'Força altíssima: lesão grave.' : vezes > 10 ? 'Perigoso, mas sobrevivível.' : 'Força bem menor: o corpo aguenta.'}
          </p>
          <p className="text-xs">{fase}</p>
        </>
      }
    >
      <svg viewBox="0 0 640 220" className="w-full bg-[#cfe8f3]">
        <rect y="170" width="640" height="50" fill="#3a4a63" />
        <rect x="560" y="60" width="30" height="110" fill="#8c8c8c" stroke="#1b2a41" strokeWidth="3" />
        {/* carro (vista lateral cortada) */}
        <g transform={`translate(${carLeft},${100})`}>
          <rect x="0" y="40" width="300" height="34" rx="8" fill="#2a7f9e" stroke="#1b2a41" strokeWidth="3" />
          <path d="M50 40 L90 6 H210 L250 40Z" fill="#cfe8f3" stroke="#1b2a41" strokeWidth="3" />
          <circle cx="60" cy="76" r="14" fill="#1b2a41" /><circle cx="240" cy="76" r="14" fill="#1b2a41" />
        </g>
        {/* boneco */}
        <g transform={`translate(${dummyX},${122})`}>
          <circle cx="0" cy="0" r="13" fill="#e9b88a" stroke="#1b2a41" strokeWidth="3" />
          <rect x="-12" y="14" width="24" height="34" rx="6" fill="#f6d743" stroke="#1b2a41" strokeWidth="3" />
        </g>
        {sofre && dt > 0.2 && (
          <circle cx={dummyX + 34} cy="128" r={20 + 22 * (1 - prog * 0.3)} fill="#fff" stroke="#1b2a41" strokeWidth="3" opacity=".9" />
        )}
        {sofre && <text x="410" y="40" className="font-mao" fontSize="30" fill={cor}>{fmt(F / 1000, 1)} kN</text>}
        <text x="14" y="30" className="font-mao" fontSize="22" fill="#1b2a41">v = {fmt(v, 1)} m/s</text>
      </svg>
    </SimFrame>
  )
}
