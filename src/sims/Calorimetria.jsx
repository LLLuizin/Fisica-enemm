import React, { useState } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import { fmt } from './hooks.js'

const CAL = 4.18 // J por cal

export default function Calorimetria() {
  const [m, setM] = useState(200)
  const [P, setP] = useState(1000)
  const [q, setQ] = useState(0.18)

  // segmentos (cal): gelo -20→0, fusão, água 0→100, vaporização, vapor 100→120
  const seg = [
    { nome: 'Gelo esquenta', Q: m * 0.5 * 20, T0: -20, T1: 0, cor: '#7cc3dc', formula: 'Q = m·c·ΔT' },
    { nome: 'Fusão (derrete)', Q: m * 80, T0: 0, T1: 0, cor: '#2a7f9e', formula: 'Q = m·L' },
    { nome: 'Água esquenta', Q: m * 1 * 100, T0: 0, T1: 100, cor: '#e8a5a0', formula: 'Q = m·c·ΔT' },
    { nome: 'Vaporização (ferve)', Q: m * 540, T0: 100, T1: 100, cor: '#d94f30', formula: 'Q = m·L' },
    { nome: 'Vapor esquenta', Q: m * 0.48 * 20, T0: 100, T1: 120, cor: '#c9b48a', formula: 'Q = m·c·ΔT' },
  ]
  const total = seg.reduce((s, x) => s + x.Q, 0)
  const Qnow = q * total
  let acc = 0
  let atual = seg[0]
  let T = -20
  for (const s of seg) {
    if (Qnow <= acc + s.Q || s === seg[seg.length - 1]) {
      atual = s
      T = s.T0 + ((s.T1 - s.T0) * (Qnow - acc)) / (s.Q || 1)
      break
    }
    acc += s.Q
  }
  const tempo = (Qnow * CAL) / P
  const tempoTotal = (total * CAL) / P

  // gráfico
  const W = 560, Hh = 240, ox = 50, oy = 260
  const xs = (Qc) => ox + (Qc / total) * W
  const ys = (t) => oy - ((t + 30) / 160) * Hh
  let ax = 0
  const pts = [[xs(0), ys(-20)]]
  seg.forEach((s) => { ax += s.Q; pts.push([xs(ax), ys(s.T1)]) })

  return (
    <SimFrame
      titulo="calorimetria · curva de aquecimento da água"
      dica="Nos patamares a temperatura NÃO sobe, mas a energia continua entrando: ela está quebrando ligações (mudança de estado), não agitando mais as moléculas."
      controles={
        <>
          <Slider label="Massa de gelo" value={m} min={50} max={500} step={10} unit="g" onChange={setM} />
          <Slider label="Potência da fonte (fogão/resistência)" value={P} min={300} max={3000} step={50} unit="W" onChange={setP} />
          <Slider label="Quanto de calor já foi fornecido" value={q} min={0} max={1} step={0.005} unit="" onChange={setQ} />
        </>
      }
      leitura={
        <>
          <Valor label="Etapa agora" v={atual.nome} unit="" />
          <Valor label="Temperatura" v={fmt(T, 0)} unit="°C" destaque />
          <Valor label="Calor fornecido" v={fmt(Qnow / 1000, 1)} unit="kcal" />
          <Valor label="Tempo decorrido" v={fmt(tempo / 60, 1)} unit="min" />
          <Valor label="Tempo p/ tudo virar vapor" v={fmt(tempoTotal / 60, 1)} unit="min" />
          <p className="mt-2 text-xs">Use: gelo c=0,5 · água c=1 · vapor c=0,48 cal/g°C · Lfusão=80 · Lvap=540 cal/g · 1 cal = 4,18 J. Repare que vaporizar custa muito mais que derreter.</p>
        </>
      }
    >
      <svg viewBox="0 0 640 300" className="w-full bg-[#f9f3e3]">
        <line x1={ox} y1={ys(0)} x2={ox + W} y2={ys(0)} stroke="#1b2a41" strokeWidth="1.5" strokeDasharray="4 4" opacity=".5" />
        <line x1={ox} y1={ys(100)} x2={ox + W} y2={ys(100)} stroke="#1b2a41" strokeWidth="1.5" strokeDasharray="4 4" opacity=".5" />
        <text x="6" y={ys(0) + 5} className="font-mao" fontSize="20" fill="#1b2a41">0°C</text>
        <text x="2" y={ys(100) + 5} className="font-mao" fontSize="20" fill="#1b2a41">100°C</text>
        <line x1={ox} y1="10" x2={ox} y2={oy} stroke="#1b2a41" strokeWidth="3" />
        <line x1={ox} y1={oy} x2={ox + W + 10} y2={oy} stroke="#1b2a41" strokeWidth="3" />
        <text x={ox + W - 120} y={oy + 28} className="font-mao" fontSize="21" fill="#1b2a41">calor fornecido Q →</text>
        {pts.slice(1).map((p, i) => (
          <line key={i} x1={pts[i][0]} y1={pts[i][1]} x2={p[0]} y2={p[1]} stroke={seg[i].cor} strokeWidth="7" strokeLinecap="round" />
        ))}
        <line x1={xs(Qnow)} y1={ys(T)} x2={xs(Qnow)} y2={oy} stroke="#d94f30" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx={xs(Qnow)} cy={ys(T)} r="9" fill="#f6d743" stroke="#1b2a41" strokeWidth="3" />
        <text x={xs(Qnow) + 12} y={ys(T) - 12} className="font-mao" fontSize="22" fill="#d94f30">{atual.formula}</text>
      </svg>
    </SimFrame>
  )
}
