import React, { useState } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import Tabs from '../components/Tabs.jsx'
import { useRaf, fmt } from './hooks.js'

const G = 10
const SC = 16
const GY = 290
const X0 = 40
const GOAL = 30
const WALL = 9.15

function Jogador({ x, cor }) {
  return (
    <g transform={`translate(${x},${GY})`}>
      <rect x="-6" y="-28" width="12" height="28" rx="3" fill={cor} stroke="#1b2a41" strokeWidth="2" />
      <circle cx="0" cy="-35" r="6" fill="#e9b88a" stroke="#1b2a41" strokeWidth="2" />
    </g>
  )
}

function Falta() {
  const [v, setV] = useState(20)
  const [ang, setAng] = useState(25)
  const [tt, setTt] = useState(null)
  const rad = (ang * Math.PI) / 180
  const vx = v * Math.cos(rad)
  const vy = v * Math.sin(rad)
  const T = (2 * vy) / G
  const A = vx * T
  const H = (vy * vy) / (2 * G)
  const yAt = (x) => {
    const t = x / vx
    return vy * t - 5 * t * t
  }
  const yWall = yAt(WALL)
  const yGoal = yAt(GOAL)
  let res = { txt: 'Chuta pra ver!', cor: '#1b2a41' }
  if (WALL / vx > T || yWall < 1.8) res = { txt: 'Bateu na barreira 🧱', cor: '#d94f30' }
  else if (yGoal < 0) res = { txt: 'Caiu antes do gol', cor: '#d94f30' }
  else if (yGoal > 2.44) res = { txt: 'Foi por cima do travessão', cor: '#d94f30' }
  else res = { txt: 'GOOOOL! ⚽', cor: '#2f7d5b' }

  useRaf((dt) => setTt((t) => (t === null ? t : Math.min(t + dt, T))), tt !== null && tt < T)

  const pts = []
  for (let i = 0; i <= 60; i++) {
    const t = (T * i) / 60
    const y = vy * t - 5 * t * t
    pts.push(`${X0 + vx * t * SC},${GY - Math.max(y, 0) * SC}`)
  }
  const bt = tt ?? 0
  const bx = X0 + vx * bt * SC
  const by = GY - Math.max(vy * bt - 5 * bt * bt, 0) * SC - 5
  const gx = X0 + GOAL * SC

  return (
    <SimFrame
      titulo="cobrança de falta · lançamento oblíquo"
      dica="Na horizontal a bola anda em velocidade constante; na vertical ela é um lançamento com gravidade. Os dois movimentos são independentes!"
      controles={
        <>
          <Slider label="Velocidade do chute" value={v} min={10} max={28} step={0.5} unit="m/s" onChange={(x) => { setV(x); setTt(null) }} />
          <Slider label="Ângulo" value={ang} min={5} max={60} step={1} unit="°" onChange={(x) => { setAng(x); setTt(null) }} />
          <button className="btn" onClick={() => setTt(0)}>Chutar ⚽</button>
        </>
      }
      leitura={
        <>
          <Valor label="Vx = v·cosθ" v={fmt(vx)} unit="m/s" />
          <Valor label="Vy = v·senθ" v={fmt(vy)} unit="m/s" />
          <Valor label="Tempo de voo" v={fmt(T, 2)} unit="s" />
          <Valor label="Alcance" v={fmt(A)} unit="m" />
          <Valor label="Altura máxima" v={fmt(H)} unit="m" />
          <p className="mt-2 text-lg font-extrabold" style={{ color: res.cor }}>{res.txt}</p>
        </>
      }
    >
      <svg viewBox="0 0 640 320" className="w-full overflow-hidden bg-[#cfe8f3]">
        <rect x="0" y={GY} width="640" height="40" fill="#5fa86b" />
        <rect x="0" y={GY} width="640" height="5" fill="#2f7d5b" />
        <polyline points={pts.join(' ')} fill="none" stroke="#1b2a41" strokeWidth="2" strokeDasharray="5 6" opacity=".55" />
        {/* gol */}
        <g stroke="#1b2a41" strokeWidth="4" fill="none">
          <line x1={gx} y1={GY} x2={gx} y2={GY - 2.44 * SC} />
          <line x1={gx} y1={GY - 2.44 * SC} x2={gx + 38} y2={GY - 2.44 * SC - 8} strokeWidth="2" />
          <line x1={gx + 38} y1={GY - 8} x2={gx + 38} y2={GY - 2.44 * SC - 8} strokeWidth="2" />
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={gx} y1={GY - 2.44 * SC * f} x2={gx + 38} y2={GY - 2.44 * SC * f - 8} strokeWidth="1" opacity=".5" />
          ))}
        </g>
        <text x={gx + 6} y={GY - 2.44 * SC - 16} className="font-mao" fontSize="20" fill="#d94f30">2,44 m</text>
        {/* barreira */}
        {[0, 1, 2].map((i) => <Jogador key={i} x={X0 + WALL * SC + i * 11 - 11} cor="#d94f30" />)}
        <text x={X0 + WALL * SC - 28} y={GY - 52} className="font-mao" fontSize="20" fill="#1b2a41">barreira 1,8 m</text>
        <Jogador x={X0 - 22} cor="#2a7f9e" />
        {/* cotas */}
        <line x1={X0} y1={GY + 22} x2={gx} y2={GY + 22} stroke="#1b2a41" strokeWidth="2" markerEnd="url(#seta)" />
        <text x={(X0 + gx) / 2 - 20} y={GY + 38} className="font-mao" fontSize="20" fill="#1b2a41">30 m até o gol</text>
        <defs>
          <marker id="seta" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#1b2a41" /></marker>
        </defs>
        <circle cx={bx} cy={by} r="6" fill="#fff" stroke="#1b2a41" strokeWidth="2.5" />
      </svg>
    </SimFrame>
  )
}

function Freada() {
  const [kmh, setKmh] = useState(108)
  const [tr, setTr] = useState(1)
  const [a, setA] = useState(6)
  const [obs, setObs] = useState(120)
  const [t, setT] = useState(null)
  const v = kmh / 3.6
  const dR = v * tr
  const dF = (v * v) / (2 * a)
  const tot = dR + dF
  const tFreio = v / a
  const bateu = tot > obs

  const pos = (time) => {
    if (time <= tr) return v * time
    const tb = Math.min(time - tr, tFreio)
    return dR + v * tb - 0.5 * a * tb * tb
  }
  const fim = tr + tFreio
  useRaf((dt) => setT((x) => (x === null ? x : Math.min(x + dt, fim))), t !== null && t < fim)

  let x = t === null ? 0 : pos(t)
  if (bateu) x = Math.min(x, obs)
  const W = 580
  const ppm = (W * 0.92) / Math.max(obs, tot, 40)
  const carX = 30 + x * ppm
  const status = t === null ? '' : t < tr ? 'reagindo…' : x < tot ? 'freando!' : 'parou'

  const reset = (f) => (val) => { f(val); setT(null) }
  return (
    <SimFrame
      titulo="distância de frenagem · MU + MUV"
      dica="Durante o tempo de reação o carro está em MU (velocidade constante). Só depois começa o MUV (v² = v₀² − 2·a·Δs)."
      controles={
        <>
          <Slider label="Velocidade" value={kmh} min={30} max={140} step={1} unit="km/h" onChange={reset(setKmh)} />
          <Slider label="Tempo de reação (celular? sono?)" value={tr} min={0.5} max={2.5} step={0.1} unit="s" onChange={reset(setTr)} />
          <Slider label="Desaceleração (pista)" value={a} min={2} max={8} step={0.5} unit="m/s²" onChange={reset(setA)} />
          <Slider label="Obstáculo a" value={obs} min={30} max={250} step={5} unit="m" onChange={reset(setObs)} />
          <button className="btn" onClick={() => setT(0)}>Frear! 🚗</button>
        </>
      }
      leitura={
        <>
          <Valor label="Velocidade" v={fmt(v)} unit="m/s" />
          <Valor label="Dist. de reação (v·t)" v={fmt(dR)} unit="m" />
          <Valor label="Dist. de frenagem (v²/2a)" v={fmt(dF)} unit="m" />
          <Valor label="TOTAL" v={fmt(tot)} unit="m" destaque />
          <p className="mt-2 text-lg font-extrabold" style={{ color: bateu ? '#d94f30' : '#2f7d5b' }}>
            {bateu ? `Não deu: bate a ${fmt(obs, 0)} m 💥` : 'Pára antes do obstáculo ✔'} <span className="text-sm font-normal">{status}</span>
          </p>
        </>
      }
    >
      <svg viewBox="0 0 640 170" className="w-full bg-[#cfe8f3]">
        <rect y="95" width="640" height="75" fill="#3a4a63" />
        <line x1="0" y1="132" x2="640" y2="132" stroke="#f5efe0" strokeWidth="3" strokeDasharray="22 16" />
        <rect x={30} y="70" width={dR * ppm} height="12" fill="#f6d743" stroke="#1b2a41" strokeWidth="2" />
        <rect x={30 + dR * ppm} y="70" width={dF * ppm} height="12" fill="#d94f30" stroke="#1b2a41" strokeWidth="2" />
        <text x={30} y="62" className="font-mao" fontSize="19" fill="#1b2a41">reação</text>
        <text x={30 + dR * ppm + 4} y="62" className="font-mao" fontSize="19" fill="#d94f30">frenagem</text>
        <g transform={`translate(${30 + obs * ppm},0)`}>
          <polygon points="0,130 10,98 20,130" fill="#e8742a" stroke="#1b2a41" strokeWidth="2" />
          <text x="-8" y="90" className="font-mao" fontSize="19" fill="#1b2a41">obstáculo</text>
        </g>
        <g transform={`translate(${carX - 44},104)`}>
          <rect x="0" y="12" width="52" height="18" rx="4" fill="#2a7f9e" stroke="#1b2a41" strokeWidth="2.5" />
          <path d="M10 12 L18 0 H36 L44 12Z" fill="#cfe8f3" stroke="#1b2a41" strokeWidth="2.5" />
          <circle cx="12" cy="32" r="6" fill="#1b2a41" /><circle cx="42" cy="32" r="6" fill="#1b2a41" />
          {t !== null && t >= tr && x < tot && <rect x="-4" y="14" width="5" height="9" fill="#d94f30" />}
        </g>
      </svg>
    </SimFrame>
  )
}

export default function Cinematica() {
  return (
    <Tabs abas={['⚽ Cobrança de falta', '🚗 Distância de frenagem']}>
      <Falta />
      <Freada />
    </Tabs>
  )
}
