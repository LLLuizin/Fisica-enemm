import React, { useState } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import Tabs from '../components/Tabs.jsx'
import { useRaf, fmt } from './hooks.js'

const APARELHOS = [
  { nome: 'Chuveiro elétrico', w: 5500, h: 0.5, cor: '#d94f30' },
  { nome: 'Ar-condicionado', w: 1400, h: 6, cor: '#2a7f9e' },
  { nome: 'Geladeira (média)', w: 150, h: 24, cor: '#2f7d5b', fixo: true },
  { nome: 'Ferro de passar', w: 1000, h: 0.5, cor: '#e8a000' },
  { nome: 'Lâmpada LED (4×)', w: 36, h: 5, cor: '#c9b48a' },
  { nome: 'TV + videogame', w: 200, h: 4, cor: '#8a5aa8' },
]

function Conta() {
  const [h, setH] = useState(APARELHOS.map((a) => a.h))
  const [tarifa, setTarifa] = useState(0.9)
  const kwh = APARELHOS.map((a, i) => (a.w * h[i] * 30) / 1000)
  const total = kwh.reduce((s, x) => s + x, 0)
  const maior = kwh.indexOf(Math.max(...kwh))
  return (
    <SimFrame
      titulo="conta de luz · E = P · Δt"
      dica="Chuveiro e ar-condicionado têm muita potência: mesmo usados pouco tempo, mandam na conta. Para trocar de unidade: W × h ÷ 1000 = kWh."
      controles={
        <>
          {APARELHOS.map((a, i) => (
            <Slider key={a.nome} label={`${a.nome} (${a.w} W)`} value={h[i]} min={0} max={a.fixo ? 24 : 10} step={0.25} unit="h/dia" color={a.cor} onChange={(v) => setH((o) => o.map((x, j) => (j === i ? v : x)))} />
          ))}
          <Slider label="Tarifa (exemplo)" value={tarifa} min={0.5} max={1.5} step={0.05} unit="R$/kWh" onChange={setTarifa} />
        </>
      }
      leitura={
        <>
          <Valor label="Consumo no mês" v={fmt(total, 0)} unit="kWh" />
          <Valor label="Valor da conta (só isso)" v={'R$ ' + fmt(total * tarifa, 2)} unit="" destaque />
          <p className="mt-2 text-sm font-bold">O vilão da casa: <span style={{ color: APARELHOS[maior].cor }}>{APARELHOS[maior].nome}</span> ({fmt((kwh[maior] / (total || 1)) * 100, 0)}%)</p>
          <p className="mt-1 text-xs">Tarifa só ilustrativa — consulte sua distribuidora. A conta real tem impostos e bandeiras.</p>
        </>
      }
    >
      <div className="space-y-2 bg-[#f9f3e3] p-4">
        {APARELHOS.map((a, i) => (
          <div key={a.nome} className="flex items-center gap-3">
            <span className="w-36 shrink-0 text-xs font-bold sm:text-sm">{a.nome}</span>
            <div className="h-6 flex-1 border-2 border-tinta bg-white">
              <div className="h-full transition-all duration-300" style={{ width: `${(kwh[i] / (Math.max(...kwh) || 1)) * 100}%`, background: a.cor }} />
            </div>
            <span className="w-20 text-right font-mono text-xs">{fmt(kwh[i], 1)} kWh</span>
          </div>
        ))}
      </div>
    </SimFrame>
  )
}

function Circuito() {
  const [V, setV] = useState(12)
  const [R1, setR1] = useState(6)
  const [R2, setR2] = useState(12)
  const [serie, setSerie] = useState(true)
  const [ph, setPh] = useState(0)
  const Req = serie ? R1 + R2 : (R1 * R2) / (R1 + R2)
  const I = V / Req
  const I1 = serie ? I : V / R1
  const I2 = serie ? I : V / R2
  const V1 = serie ? I * R1 : V
  const V2 = serie ? I * R2 : V
  useRaf((dt) => setPh((p) => (p + dt * I * 40) % 50), true)

  const dots = (path) =>
    Array.from({ length: 14 }, (_, i) => ({ i })).map(({ i }) => i)
  const lamp = (x, y, P) => (
    <g transform={`translate(${x},${y})`}>
      <circle r="26" fill={`rgba(246,215,67,${Math.min(0.25 + P / 14, 1)})`} stroke="#1b2a41" strokeWidth="3" />
      <circle r="44" fill="#f6d743" opacity={Math.min(P / 30, 0.4)} />
      <path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#1b2a41" strokeWidth="3" />
    </g>
  )
  return (
    <SimFrame
      titulo="circuito · 1ª lei de ohm · série × paralelo"
      dica="SÉRIE: mesma corrente, tensão se divide, resistências somam. PARALELO: mesma tensão, corrente se divide, resistência equivalente DIMINUI."
      controles={
        <>
          <div className="flex gap-2">
            <button className={`border-2 border-tinta px-3 py-1 font-bold ${serie ? 'bg-tinta text-papel' : 'bg-papel'}`} onClick={() => setSerie(true)}>Série</button>
            <button className={`border-2 border-tinta px-3 py-1 font-bold ${!serie ? 'bg-tinta text-papel' : 'bg-papel'}`} onClick={() => setSerie(false)}>Paralelo</button>
          </div>
          <Slider label="Tensão da bateria V" value={V} min={3} max={24} step={1} unit="V" onChange={setV} />
          <Slider label="Resistor 1" value={R1} min={2} max={30} step={1} unit="Ω" onChange={setR1} />
          <Slider label="Resistor 2" value={R2} min={2} max={30} step={1} unit="Ω" onChange={setR2} />
        </>
      }
      leitura={
        <>
          <Valor label="R equivalente" v={fmt(Req, 1)} unit="Ω" />
          <Valor label="Corrente total I = V/Req" v={fmt(I, 2)} unit="A" destaque />
          <Valor label="R1: tensão · corrente" v={`${fmt(V1, 1)} V · ${fmt(I1, 2)} A`} unit="" />
          <Valor label="R2: tensão · corrente" v={`${fmt(V2, 1)} V · ${fmt(I2, 2)} A`} unit="" />
          <Valor label="Potência total P = V·I" v={fmt(V * I, 1)} unit="W" />
        </>
      }
    >
      <svg viewBox="0 0 640 260" className="w-full bg-[#f9f3e3]">
        <g stroke="#1b2a41" strokeWidth="4" fill="none" strokeLinejoin="round">
          <path d="M 60 130 V 40 H 580 V 130" />
          <path d="M 60 130 V 220 H 580 V 130" />
          <path d={serie ? '' : 'M 250 40 V 220 M 440 40 V 220'} />
        </g>
        {/* bateria */}
        <g transform="translate(60,130)"><rect x="-18" y="-22" width="36" height="44" fill="#f5efe0" stroke="#1b2a41" strokeWidth="4" /><text y="7" textAnchor="middle" fontWeight="800" fontSize="16">{V}V</text></g>
        {serie ? (
          <>
            {lamp(250, 40, V1 * I1)}
            {lamp(440, 40, V2 * I2)}
            <text x="226" y="100" className="font-mao" fontSize="22" fill="#1b2a41">R1={R1}Ω</text>
            <text x="416" y="100" className="font-mao" fontSize="22" fill="#1b2a41">R2={R2}Ω</text>
          </>
        ) : (
          <>
            <path d="M 150 40 H 590" stroke="none" />
            {lamp(250, 130, V1 * I1)}
            {lamp(440, 130, V2 * I2)}
            <text x="196" y="190" className="font-mao" fontSize="22" fill="#1b2a41">R1={R1}Ω</text>
            <text x="386" y="190" className="font-mao" fontSize="22" fill="#1b2a41">R2={R2}Ω</text>
          </>
        )}
        {/* elétrons correndo */}
        {Array.from({ length: 28 }, (_, i) => {
          const s = (i * 50 + ph) % 1400
          let x, y
          if (s < 90) { x = 60; y = 130 - s }
          else if (s < 610) { x = 60 + (s - 90); y = 40 }
          else if (s < 790) { x = 580; y = 40 + (s - 610) }
          else if (s < 1310) { x = 580 - (s - 790); y = 220 }
          else { x = 60; y = 220 - (s - 1310) }
          return <circle key={i} cx={x} cy={y} r="4" fill="#2a7f9e" opacity=".85" />
        })}
      </svg>
    </SimFrame>
  )
}

export default function Eletricidade() {
  return (
    <Tabs abas={['Conta de luz (kWh)', 'Circuitos (Ohm)']}>
      <Conta />
      <Circuito />
    </Tabs>
  )
}
