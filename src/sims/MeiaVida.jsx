import React, { useState } from 'react'
import { Valor, SimFrame } from '../components/ui.jsx'
import { fmt } from './hooks.js'

const ISOTOPOS = [
  { nome: 'Iodo-131 (medicina nuclear)', t: 8, un: 'dias', ex: 'usado no tratamento de tireoide' },
  { nome: 'Césio-137 (Goiânia, 1987)', t: 30, un: 'anos', ex: 'acidente radiológico de Goiânia' },
  { nome: 'Carbono-14 (datação)', t: 5730, un: 'anos', ex: 'datar fósseis e múmias' },
  { nome: 'Urânio-238', t: 4.5e9, un: 'anos', ex: 'quase a idade da Terra!' },
]

const TOTAL = 100
const novo = () => Array.from({ length: TOTAL }, () => true)

export default function MeiaVida() {
  const [atomos, setAtomos] = useState(novo())
  const [n, setN] = useState(0)
  const [iso, setIso] = useState(1)
  const vivos = atomos.filter(Boolean).length
  const I = ISOTOPOS[iso]

  const passa = () => {
    if (vivos <= 1) return
    const idx = atomos.map((a, i) => (a ? i : -1)).filter((i) => i >= 0)
    // sorteia metade (arredonda para baixo) para decair
    const emb = [...idx].sort(() => Math.random() - 0.5)
    const decai = new Set(emb.slice(0, Math.floor(idx.length / 2)))
    setAtomos((a) => a.map((x, i) => (decai.has(i) ? false : x)))
    setN((x) => x + 1)
  }
  const reset = () => { setAtomos(novo()); setN(0) }
  const tempo = n * I.t
  const tempoTxt = tempo >= 1e6 ? (tempo / 1e9).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' bilhões' : tempo.toLocaleString('pt-BR')

  return (
    <SimFrame
      titulo="radioatividade · meia-vida"
      dica="Meia-vida é o tempo para a metade dos átomos instáveis decair. Depois de n meias-vidas sobra 1/2ⁿ. Não importa quantos átomos você tem: o ritmo é sempre 'metade a cada T'."
      controles={
        <>
          <div className="flex flex-wrap gap-2">
            {ISOTOPOS.map((x, i) => (
              <button key={x.nome} onClick={() => { setIso(i); reset() }} className={`border-2 border-tinta px-2 py-1 text-left text-xs font-bold ${iso === i ? 'bg-tinta text-papel' : 'bg-papel hover:bg-sol'}`}>{x.nome}</button>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="btn" onClick={passa}>Passar 1 meia-vida</button>
            <button className="btn bg-white" onClick={reset}>Recomeçar</button>
          </div>
        </>
      }
      leitura={
        <>
          <Valor label="Meia-vida" v={I.t.toLocaleString('pt-BR')} unit={I.un} />
          <Valor label="Meias-vidas passadas (n)" v={n} unit="" />
          <Valor label="Tempo total" v={tempoTxt} unit={I.un} />
          <Valor label="Átomos ainda ativos" v={`${vivos} de ${TOTAL}`} unit="" destaque />
          <Valor label="Fração N/N₀ = 1/2ⁿ" v={n === 0 ? '1' : `1/${2 ** n}`} unit="" />
          <p className="mt-2 text-xs">{I.ex}.</p>
        </>
      }
    >
      <div className="grid grid-cols-10 gap-1.5 bg-[#14213a] p-4 sm:gap-2 sm:p-6">
        {atomos.map((a, i) => (
          <div key={i} className="aspect-square rounded-full border-2 transition-all duration-500"
            style={{ background: a ? '#f6d743' : 'transparent', borderColor: a ? '#f6d743' : '#3a4a63', boxShadow: a ? '0 0 10px #f6d743aa' : 'none', transform: a ? 'scale(1)' : 'scale(.45)' }} />
        ))}
      </div>
    </SimFrame>
  )
}
