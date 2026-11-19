import React, { useState } from 'react'
import { Slider, SimFrame, Valor } from '../components/ui.jsx'
import Tabs from '../components/Tabs.jsx'
import { fmt } from './hooks.js'

const SC = 8 // px por cm
const CX = 320
const CY = 150

function Lente() {
  const [p, setP] = useState(30)
  const [f, setF] = useState(10)
  const ho = 4 // cm
  const semImagem = Math.abs(p - f) < 0.4
  const pl = semImagem ? 1e6 : (p * f) / (p - f)
  const A = -pl / p
  const hi = A * ho
  let tipo = ''
  if (semImagem) tipo = 'Raios paralelos: não forma imagem (objeto no foco)'
  else if (pl > 0) tipo = `Real, invertida, ${Math.abs(A) > 1 ? 'maior' : Math.abs(A) < 1 ? 'menor' : 'do mesmo tamanho'}`
  else tipo = 'Virtual, direita, maior (lupa!)'

  const ox = CX - p * SC
  const oy = CY - ho * SC
  const ix = CX + pl * SC
  const iy = CY - hi * SC
  const clipX = (x) => Math.max(-100, Math.min(740, x))
  const ray = (x1, y1, x2, y2) => {
    // prolonga linha até x=640
    const m = (y2 - y1) / (x2 - x1 || 1e-6)
    return [640, y1 + m * (640 - x1)]
  }
  const [r1x, r1y] = ray(CX, oy, CX + f * SC, CY) // raio paralelo → passa pelo foco
  const [r2x, r2y] = ray(ox, oy, CX, CY) // raio central
  return (
    <SimFrame
      titulo="lente convergente · formação de imagens"
      dica="Equação de Gauss: 1/f = 1/p + 1/p′. p′ positivo = imagem real (do outro lado, pode ser projetada). p′ negativo = virtual (só se vê olhando pela lente)."
      controles={
        <>
          <Slider label="Distância do objeto (p)" value={p} min={4} max={45} step={0.5} unit="cm" onChange={setP} />
          <Slider label="Distância focal (f)" value={f} min={5} max={20} step={0.5} unit="cm" onChange={setF} />
        </>
      }
      leitura={
        <>
          <Valor label="Posição da imagem p′" v={semImagem ? '∞' : fmt(pl, 1)} unit="cm" destaque />
          <Valor label="Aumento A = −p′/p" v={semImagem ? '—' : fmt(A, 2)} unit="×" />
          <p className="mt-2 font-extrabold">{tipo}</p>
          <p className="mt-1 text-xs">Câmera/projetor: objeto além do foco → imagem real invertida. Lupa: objeto entre a lente e o foco → imagem virtual ampliada.</p>
        </>
      }
    >
      <svg viewBox="0 0 640 300" className="w-full overflow-hidden bg-[#f9f3e3]">
        <line x1="0" y1={CY} x2="640" y2={CY} stroke="#1b2a41" strokeWidth="1.5" />
        {[-2, -1, 1, 2].map((k) => (
          <g key={k}>
            <circle cx={CX + k * f * SC} cy={CY} r="4" fill="#d94f30" />
            <text x={CX + k * f * SC - 6} y={CY + 22} className="font-mao" fontSize="18" fill="#d94f30">{Math.abs(k) === 1 ? 'F' : '2F'}</text>
          </g>
        ))}
        {/* lente */}
        <path d={`M ${CX} 20 Q ${CX + 22} ${CY} ${CX} 280 Q ${CX - 22} ${CY} ${CX} 20`} fill="#cfe8f3" stroke="#1b2a41" strokeWidth="3" opacity=".9" />
        {/* objeto */}
        <line x1={ox} y1={CY} x2={ox} y2={oy} stroke="#2f7d5b" strokeWidth="6" />
        <polygon points={`${ox - 7},${oy + 9} ${ox},${oy - 5} ${ox + 7},${oy + 9}`} fill="#2f7d5b" />
        {/* raios */}
        <line x1={ox} y1={oy} x2={CX} y2={oy} stroke="#d94f30" strokeWidth="2.5" />
        {!semImagem && <line x1={CX} y1={oy} x2={r1x} y2={r1y} stroke="#d94f30" strokeWidth="2.5" />}
        {semImagem && <line x1={CX} y1={oy} x2={640} y2={oy + ((CY - oy) / (f * SC)) * (640 - CX)} stroke="#d94f30" strokeWidth="2.5" />}
        <line x1={ox} y1={oy} x2={r2x} y2={r2y} stroke="#2a7f9e" strokeWidth="2.5" />
        {pl < 0 && !semImagem && (
          <>
            <line x1={CX} y1={oy} x2={ix} y2={iy} stroke="#d94f30" strokeWidth="2" strokeDasharray="5 5" />
            <line x1={CX} y1={CY} x2={ix} y2={iy} stroke="#2a7f9e" strokeWidth="2" strokeDasharray="5 5" />
          </>
        )}
        {/* imagem */}
        {!semImagem && Math.abs(ix) < 700 && (
          <g opacity={pl > 0 ? 1 : 0.55}>
            <line x1={ix} y1={CY} x2={ix} y2={iy} stroke="#e8a000" strokeWidth="6" strokeDasharray={pl > 0 ? '' : '6 4'} />
            <polygon points={`${ix - 7},${iy + (hi > 0 ? 9 : -9)} ${ix},${iy + (hi > 0 ? -5 : 5)} ${ix + 7},${iy + (hi > 0 ? 9 : -9)}`} fill="#e8a000" />
          </g>
        )}
        <text x="10" y="30" className="font-mao" fontSize="22" fill="#1b2a41">objeto</text>
      </svg>
    </SimFrame>
  )
}

const MEIOS = [['Ar', 1.0], ['Água', 1.33], ['Vidro', 1.5], ['Diamante', 2.42]]

function Refracao() {
  const [n1, setN1] = useState(1.5)
  const [n2, setN2] = useState(1.0)
  const [th, setTh] = useState(30)
  const t1 = (th * Math.PI) / 180
  const s2 = (n1 * Math.sin(t1)) / n2
  const total = s2 > 1
  const t2 = total ? 0 : Math.asin(s2)
  const crit = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null
  const L = 150
  const cx = 320, cy = 150
  return (
    <SimFrame
      titulo="refração · lei de snell · reflexão total"
      dica="Indo do meio mais refringente (n maior) para o menos, a luz se afasta da normal. Passando de um ângulo crítico, ela não sai mais: é a reflexão total (fibra óptica!)."
      controles={
        <>
          <Slider label="Ângulo de incidência" value={th} min={0} max={85} step={1} unit="°" onChange={setTh} />
          <div>
            <p className="mb-1 text-sm font-bold">Meio de cima (n₁ = {n1})</p>
            <div className="flex flex-wrap gap-2">{MEIOS.map(([nm, n]) => <button key={nm} onClick={() => setN1(n)} className={`border-2 border-tinta px-2 py-0.5 text-sm font-bold ${n1 === n ? 'bg-tinta text-papel' : 'bg-papel hover:bg-sol'}`}>{nm}</button>)}</div>
          </div>
          <div>
            <p className="mb-1 text-sm font-bold">Meio de baixo (n₂ = {n2})</p>
            <div className="flex flex-wrap gap-2">{MEIOS.map(([nm, n]) => <button key={nm} onClick={() => setN2(n)} className={`border-2 border-tinta px-2 py-0.5 text-sm font-bold ${n2 === n ? 'bg-tinta text-papel' : 'bg-papel hover:bg-sol'}`}>{nm}</button>)}</div>
          </div>
        </>
      }
      leitura={
        <>
          <Valor label="n₁·sen θ₁" v={fmt(n1 * Math.sin(t1), 3)} unit="" />
          <Valor label="Ângulo refratado θ₂" v={total ? '—' : fmt((t2 * 180) / Math.PI, 1)} unit="°" destaque />
          <Valor label="Ângulo crítico" v={crit ? fmt(crit, 1) : 'não existe'} unit={crit ? '°' : ''} />
          <p className="mt-2 font-extrabold" style={{ color: total ? '#d94f30' : '#2f7d5b' }}>{total ? 'REFLEXÃO TOTAL: a luz volta toda pro meio 1.' : 'Parte da luz atravessa e se desvia.'}</p>
        </>
      }
    >
      <svg viewBox="0 0 640 300" className="w-full bg-[#f9f3e3]">
        <rect y="0" width="640" height={cy} fill="#cfe8f3" opacity={0.35 + (n1 - 1) * 0.2} />
        <rect y={cy} width="640" height={300 - cy} fill="#7cc3dc" opacity={0.35 + (n2 - 1) * 0.2} />
        <line x1="0" y1={cy} x2="640" y2={cy} stroke="#1b2a41" strokeWidth="3" />
        <line x1={cx} y1="10" x2={cx} y2="290" stroke="#1b2a41" strokeWidth="1.5" strokeDasharray="6 5" />
        <text x={cx + 8} y="22" className="font-mao" fontSize="20" fill="#1b2a41">normal</text>
        <line x1={cx - Math.sin(t1) * L} y1={cy - Math.cos(t1) * L} x2={cx} y2={cy} stroke="#d94f30" strokeWidth="4" />
        <line x1={cx} y1={cy} x2={cx + Math.sin(t1) * L} y2={cy - Math.cos(t1) * L} stroke="#d94f30" strokeWidth={total ? 4 : 1.5} opacity={total ? 1 : 0.35} />
        {!total && <line x1={cx} y1={cy} x2={cx + Math.sin(t2) * L} y2={cy + Math.cos(t2) * L} stroke="#d94f30" strokeWidth="4" />}
        <text x="12" y="28" className="font-mao" fontSize="22" fill="#1b2a41">n₁ = {n1}</text>
        <text x="12" y="285" className="font-mao" fontSize="22" fill="#1b2a41">n₂ = {n2}</text>
      </svg>
    </SimFrame>
  )
}

export default function Optica() {
  return (
    <Tabs abas={['Lentes e imagens', 'Refração e reflexão total']}>
      <Lente />
      <Refracao />
    </Tabs>
  )
}
