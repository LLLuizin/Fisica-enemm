import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import Tabs from '../components/Tabs.jsx'
import { fmt } from './hooks.js'

const FLUIDOS = [
  { nome: 'Água doce', rho: 1000, cor: '#7cc3dc' },
  { nome: 'Água do mar', rho: 1025, cor: '#5aaecb' },
  { nome: 'Mar Morto', rho: 1240, cor: '#6fb5b0' },
  { nome: 'Óleo', rho: 900, cor: '#e8c35a' },
]

function Empuxo() {
  const [rho, setRho] = useState(600)
  const [f, setF] = useState(0)
  const fl = FLUIDOS[f]
  const V = 0.002 // m³ (2 litros)
  const P = rho * V * 10
  const frac = Math.min(rho / fl.rho, 1)
  const flutua = rho < fl.rho
  const Esub = fl.rho * V * frac * 10
  const H = 100
  const surf = 150
  const bottom = 270
  const topY = flutua ? surf - H * (1 - frac) : bottom - H
  const submerso = flutua ? H * frac : H

  return (
    <SimFrame
      titulo="princípio de arquimedes · empuxo"
      dica="Flutua quem tem densidade média MENOR que a do líquido. O empuxo é o peso do líquido deslocado: E = ρ_líquido · V_submerso · g."
      controles={
        <>
          <Slider label="Densidade do objeto" value={rho} min={100} max={2000} step={10} unit="kg/m³" onChange={setRho} />
          <div className="flex flex-wrap gap-2">
            {FLUIDOS.map((x, i) => (
              <button key={x.nome} onClick={() => setF(i)} className={`border-2 border-tinta px-2 py-1 text-sm font-bold ${f === i ? 'bg-tinta text-papel' : 'bg-papel hover:bg-sol'}`}>
                {x.nome}
              </button>
            ))}
          </div>
          <p className="text-xs">Volume do objeto fixo: 2 L (0,002 m³). Líquido: {fl.rho} kg/m³.</p>
        </>
      }
      leitura={
        <>
          <Valor label="Peso P = ρ_obj·V·g" v={fmt(P, 1)} unit="N" />
          <Valor label="Empuxo E (parte submersa)" v={fmt(Esub, 1)} unit="N" />
          <Valor label="Parte submersa" v={fmt(frac * 100, 0)} unit="%" destaque />
          <p className="mt-2 font-extrabold" style={{ color: flutua ? '#2f7d5b' : '#d94f30' }}>
            {flutua ? `Flutua: E = P. Fração submersa = ρ_obj/ρ_líq = ${fmt(frac, 2)}` : rho === fl.rho ? 'Equilíbrio: fica "entre duas águas".' : 'Afunda: P > E máximo.'}
          </p>
        </>
      }
    >
      <svg viewBox="0 0 400 300" className="mx-auto w-full max-w-xl bg-[#f9f3e3]">
        <rect x="60" y={surf} width="280" height={bottom - surf + 8} fill={fl.cor} opacity=".85" />
        <path d={`M60 ${surf} q 20 -8 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`} fill="none" stroke="#1b2a41" strokeWidth="2.5" />
        <path d="M60 60 V278 H340 V60" fill="none" stroke="#1b2a41" strokeWidth="5" strokeLinejoin="round" />
        <motion.g animate={{ y: topY }} transition={{ type: 'spring', stiffness: 80, damping: 11 }}>
          <rect x="150" y="0" width="100" height={H} fill="#c28d5a" stroke="#1b2a41" strokeWidth="3.5" />
          <rect x="150" y={H - submerso} width="100" height={submerso} fill={fl.cor} opacity=".35" />
          <text x="200" y={H / 2 + 6} textAnchor="middle" fontSize="20" fontWeight="800" fill="#1b2a41">{rho}</text>
          {/* setas */}
          <g stroke="#d94f30" strokeWidth="4"><line x1="200" y1={H} x2="200" y2={H + Math.min(P * 2.2, 90)} /></g>
          <text x="210" y={H + Math.min(P * 2.2, 90) + 14} className="font-mao" fontSize="22" fill="#d94f30">P</text>
          <g stroke="#2f7d5b" strokeWidth="4"><line x1="226" y1={H} x2="226" y2={H - Math.min(Esub * 2.2, 90)} /></g>
          <text x="232" y={H - Math.min(Esub * 2.2, 90) + 10} className="font-mao" fontSize="22" fill="#2f7d5b">E</text>
        </motion.g>
      </svg>
    </SimFrame>
  )
}

function Pressao() {
  const [prof, setProf] = useState(20)
  const p = 1 + prof / 10 // atm (10 m de água ≈ 1 atm)
  const Pa = 1e5 + 1000 * 10 * prof
  return (
    <SimFrame
      titulo="teorema de stevin · pressão na profundidade"
      dica="A cada 10 m de água a pressão sobe ~1 atm. Por isso o mergulhador sente os ouvidos e por isso barragens têm base mais larga."
      controles={<Slider label="Profundidade do mergulhador" value={prof} min={0} max={60} step={1} unit="m" onChange={setProf} />}
      leitura={
        <>
          <Valor label="Pressão da água ρ·g·h" v={fmt((1000 * 10 * prof) / 1e5, 1)} unit="atm" />
          <Valor label="+ pressão atmosférica" v="1,0" unit="atm" />
          <Valor label="Pressão total" v={fmt(p, 1)} unit="atm" destaque />
          <Valor label="Em pascal" v={fmt(Pa / 1000, 0)} unit="kPa" />
        </>
      }
    >
      <svg viewBox="0 0 400 320" className="mx-auto w-full max-w-xl bg-[#cfe8f3]">
        <rect x="0" y="40" width="400" height="280" fill="#2a7f9e" opacity=".9" />
        <path d="M0 40 q 25 -10 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0" fill="none" stroke="#1b2a41" strokeWidth="3" />
        {[0, 10, 20, 30, 40, 50, 60].map((m) => (
          <g key={m}>
            <line x1="20" x2="45" y1={40 + m * 4.4} y2={40 + m * 4.4} stroke="#f5efe0" strokeWidth="2" />
            <text x="52" y={44 + m * 4.4} className="font-mao" fontSize="19" fill="#f5efe0">{m} m</text>
          </g>
        ))}
        <motion.g animate={{ y: 40 + prof * 4.4 }} transition={{ type: 'spring', stiffness: 90, damping: 14 }}>
          <circle cx="250" cy="-4" r="10" fill="#e9b88a" stroke="#1b2a41" strokeWidth="3" />
          <rect x="240" y="6" width="22" height="30" rx="5" fill="#f6d743" stroke="#1b2a41" strokeWidth="3" />
          <rect x="262" y="8" width="8" height="26" fill="#d94f30" stroke="#1b2a41" strokeWidth="2" />
          <line x1="250" y1="-14" x2="250" y2={-30 - prof * 4.4} stroke="#f5efe0" strokeDasharray="3 5" strokeWidth="2" />
        </motion.g>
        <text x="280" y="70" className="font-mao" fontSize="30" fill="#f6d743">{fmt(p, 1)} atm</text>
      </svg>
    </SimFrame>
  )
}

export default function Hidro() {
  return (
    <Tabs abas={['Boia ou afunda? (Empuxo)', 'Mergulho (Pressão)']}>
      <Empuxo />
      <Pressao />
    </Tabs>
  )
}
