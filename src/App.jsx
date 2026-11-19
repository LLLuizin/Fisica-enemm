import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Hero from './components/Hero.jsx'
import TopicSection from './components/TopicSection.jsx'
import { Mapa, Metodo, Conversor } from './components/Extras.jsx'
import { topics } from './data/topics.js'

const CHAVE = 'fisica-na-real:progresso'

const IMPORTA = [
  ['Seu celular', 'GPS corrige o tempo pela relatividade, a câmera usa o efeito fotoelétrico e o 5G é onda eletromagnética.'],
  ['O hospital', 'Raio X, ressonância, ultrassom e radioterapia são física pura aplicada em vidas.'],
  ['A luz da sua casa', 'Do rio que gira a turbina à tomada: energia, indução e circuitos o caminho inteiro.'],
  ['O clima do planeta', 'Efeito estufa, correntes de calor e energia renovável são termologia e ondas em escala global.'],
]

export default function App() {
  const [prog, setProg] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || {} } catch { return {} }
  })
  useEffect(() => {
    try { localStorage.setItem(CHAVE, JSON.stringify(prog)) } catch { /* sem storage */ }
  }, [prog])

  const responder = (id) => (ok) => setProg((p) => (p[id] ? p : { ...p, [id]: ok ? 'ok' : 'erro' }))
  const feitas = Object.keys(prog).length
  const acertos = Object.values(prog).filter((v) => v === 'ok').length

  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-40 border-b-[2.5px] border-tinta bg-papel/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <a href="#top" className="flex items-center gap-2 font-display text-xl font-black no-underline">
            <svg width="30" height="30" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="44" fill="#f6d743" stroke="#1b2a41" strokeWidth="7" />
              <ellipse cx="50" cy="50" rx="40" ry="14" fill="none" stroke="#1b2a41" strokeWidth="5" transform="rotate(-30 50 50)" />
              <circle cx="50" cy="50" r="7" fill="#d94f30" />
            </svg>
            Física na real
          </a>
          <div className="hidden gap-4 text-sm font-bold md:flex">
            <a href="#mapa" className="hover:underline">Mapa</a>
            <a href="#cinematica" className="hover:underline">Mecânica</a>
            <a href="#termologia" className="hover:underline">Calor</a>
            <a href="#ondas" className="hover:underline">Ondas</a>
            <a href="#eletricidade" className="hover:underline">Eletricidade</a>
          </div>
          <div className="flex items-center gap-2 border-2 border-tinta bg-sol px-3 py-1 text-sm font-extrabold shadow-carimbo2" title="Questões respondidas e acertos de primeira">
            <span>{feitas}/{topics.length}</span>
            <span className="h-2 w-16 border border-tinta bg-papel"><span className="block h-full bg-mata transition-all" style={{ width: `${(acertos / topics.length) * 100}%` }} /></span>
            <span>{acertos} ✔</span>
          </div>
        </div>
      </nav>

      <span id="top" />
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-5 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="rotulo">por que estudar isso?</p>
            <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl">A física está <span className="marca-texto">em tudo</span>.</h2>
            <p className="mt-3 text-lg">E o ENEM sabe disso: ele quase nunca pergunta a fórmula solta, pergunta a situação.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {IMPORTA.map(([t, d], i) => (
              <motion.div key={t} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="carimbo-sm bg-white/80 p-4" style={{ transform: `rotate(${[-0.8, 0.6, 0.5, -0.6][i]}deg)` }}>
                <h3 className="font-display text-xl font-bold">{t}</h3>
                <p className="mt-1 leading-snug">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Mapa progresso={prog} />
      <Metodo />
      <Conversor />

      {topics.map((t) => (
        <TopicSection key={t.id} t={t} estado={prog[t.id]} onResponder={responder(t.id)} />
      ))}

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <div className="carimbo bg-sol/50 p-8">
          <p className="rotulo">fechamento do caderno</p>
          <h2 className="font-display text-4xl font-black sm:text-5xl">
            {feitas === 0 ? 'Bora resolver a primeira?' : `Você fez ${feitas} de ${topics.length} questões`}
          </h2>
          <p className="mt-3 text-lg">
            {feitas === topics.length
              ? `Terminou! ${acertos} acertos de primeira. Volte nas que errou e refaça.`
              : 'Cada matéria tem uma questão no estilo ENEM no final. Resolva, veja o passo a passo e volte nas simulações quando bater dúvida.'}
          </p>
          <a href="#mapa" className="btn mt-5">Voltar ao mapa</a>
          {feitas > 0 && (
            <button className="btn ml-3 bg-papel" onClick={() => setProg({})}>Zerar progresso</button>
          )}
        </div>
      </section>

      <footer className="border-t-[2.5px] border-tinta bg-tinta px-4 py-8 text-center text-papel">
        <p className="font-display text-xl font-bold">Física na real</p>
        <p className="mx-auto mt-1 max-w-xl text-sm opacity-80">
          Material de estudo com questões autorais no estilo ENEM. Valores nas simulações são didáticos e arredondados (g = 10 m/s²). Confira sempre o edital e as provas oficiais do Inep.
        </p>
      </footer>
    </div>
  )
}
