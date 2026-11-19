import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LETRAS = ['A', 'B', 'C', 'D', 'E']

export default function Quiz({ questao, cor, estado, onResponder }) {
  const [sel, setSel] = useState(null)
  const respondida = sel !== null
  const acertou = sel === questao.correta

  const escolher = (i) => {
    if (respondida) return
    setSel(i)
    onResponder(i === questao.correta)
  }

  return (
    <div className="carimbo relative bg-white/80 p-5 sm:p-6">
      <span className="fita -top-3 left-6 rotate-[-3deg]" />
      <div className="mb-3 flex items-center gap-3">
        <span className="rotulo">Como o ENEM cobra</span>
        {estado === 'ok' && <span className="border-2 border-tinta bg-mata px-2 text-xs font-bold text-papel">acertou de primeira</span>}
        {estado === 'erro' && <span className="border-2 border-tinta bg-tomate px-2 text-xs font-bold text-papel">errou da 1ª vez</span>}
      </div>
      <p className="text-[17px] leading-relaxed">{questao.enunciado}</p>

      <div className="mt-4 grid gap-2">
        {questao.opcoes.map((o, i) => {
          let cls = 'bg-papel hover:bg-sol'
          if (respondida) {
            if (i === questao.correta) cls = 'bg-mata text-papel'
            else if (i === sel) cls = 'bg-tomate text-papel'
            else cls = 'bg-papel opacity-50'
          }
          return (
            <button
              key={i}
              onClick={() => escolher(i)}
              className={`flex items-center gap-3 border-2 border-tinta px-3 py-2 text-left font-semibold transition-colors ${cls}`}
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-current font-mao text-xl leading-none">{LETRAS[i]}</span>
              {o}
            </button>
          )
        })}
      </div>

      <AnimatePresence>
        {respondida && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 border-2 border-dashed border-tinta bg-sol/30 p-4">
            <p className="font-display text-xl font-bold">{acertou ? 'Mandou bem!' : 'Quase! Olha como resolve:'}</p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5">
              {questao.passos.map((p, i) => <li key={i}>{p}</li>)}
            </ol>
            <button className="mt-3 text-sm font-bold underline decoration-tomate decoration-2 underline-offset-4" onClick={() => setSel(null)}>
              refazer a questão
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
