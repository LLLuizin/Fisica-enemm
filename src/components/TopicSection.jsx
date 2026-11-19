import React from 'react'
import { motion } from 'framer-motion'
import Tex from './Tex.jsx'
import Quiz from './Quiz.jsx'
import { sims } from '../sims/index.js'

const FREQ = { alta: 'cai muito', média: 'cai bastante' }

export default function TopicSection({ t, estado, onResponder }) {
  const Sim = sims[t.id]
  return (
    <section id={t.id} className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} className="relative">
        <span className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[9rem] font-black leading-none opacity-[0.12] sm:text-[13rem]" style={{ color: t.cor }}>
          {t.num}
        </span>
        <p className="rotulo" style={{ color: t.cor }}>{t.apelido}</p>
        <h2 className="mt-1 font-display text-4xl font-black leading-tight sm:text-6xl">
          <span className="marca-texto">{t.titulo}</span>
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-[1.4fr_1fr]">
          <p className="max-w-2xl text-lg leading-relaxed">{t.porque}</p>
          <div className="carimbo-sm rotate-1 bg-sol/50 p-4">
            <p className="font-mao text-2xl leading-none text-tomate">no dia a dia</p>
            <ul className="mt-2 space-y-1 text-sm font-semibold">
              {t.cotidiano.map((c) => <li key={c}>→ {c}</li>)}
            </ul>
            <p className="mt-3 inline-block border-2 border-tinta bg-papel px-2 py-0.5 text-xs font-bold uppercase tracking-wider">
              no ENEM: {FREQ[t.freq]}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="mt-10">
        <h3 className="mb-3 font-display text-2xl font-bold">Veja acontecendo</h3>
        {Sim && <Sim />}
      </div>

      <div className="mt-12">
        <h3 className="mb-4 font-display text-2xl font-bold">Fórmulas que você precisa saber</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.formulas.map((f, i) => (
            <motion.div
              key={f.nome}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.06 }}
              className="carimbo-sm flex flex-col justify-between bg-white/80 p-4"
              style={{ borderTop: `8px solid ${t.cor}` }}
            >
              <p className="text-sm font-extrabold uppercase tracking-wide">{f.nome}</p>
              <div className="scroll-x my-3 py-1"><Tex block>{f.tex}</Tex></div>
              <p className="font-mao text-xl leading-tight text-tinta2">{f.nota}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.25fr]">
        <div className="relative h-fit border-[2.5px] border-tinta bg-[#fff3c4] p-5 shadow-carimbo">
          <span className="fita -top-3 right-8 rotate-3" />
          <h3 className="font-display text-2xl font-bold">Pegadinhas clássicas</h3>
          <ul className="mt-3 space-y-3">
            {t.pegadinhas.map((p) => (
              <li key={p} className="flex gap-3 leading-snug">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-tomate text-xs font-black text-papel">!</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <Quiz questao={t.questao} cor={t.cor} estado={estado} onResponder={onResponder} />
      </div>
    </section>
  )
}
