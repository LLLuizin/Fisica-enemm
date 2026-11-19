import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { topics } from '../data/topics.js'

export function Mapa({ progresso }) {
  return (
    <section id="mapa" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="rotulo">por onde começar</p>
      <h2 className="font-display text-4xl font-black sm:text-5xl">O mapa da <span className="marca-texto">física do ENEM</span></h2>
      <p className="mt-3 max-w-2xl text-lg">
        Clique numa matéria pra ir direto. A etiqueta mostra o quanto o tema costuma aparecer nas provas (uma impressão geral, confira sempre as provas dos últimos anos).
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t, i) => (
          <motion.a
            key={t.id}
            href={`#${t.id}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.05 }}
            whileHover={{ y: -4, rotate: i % 2 ? 0.8 : -0.8 }}
            className="carimbo group relative flex gap-4 bg-white/80 p-4 no-underline"
          >
            <span className="font-display text-5xl font-black leading-none" style={{ color: t.cor }}>{t.num}</span>
            <span className="flex-1">
              <span className="block font-display text-xl font-bold leading-tight">{t.titulo}</span>
              <span className="block font-mao text-xl leading-tight text-tinta2">{t.apelido}</span>
              <span className="mt-2 flex items-center gap-2 text-xs font-bold">
                <span className={`border-2 border-tinta px-1.5 py-0.5 uppercase ${t.freq === 'alta' ? 'bg-sol' : 'bg-papel'}`}>cai {t.freq === 'alta' ? 'muito' : 'bastante'}</span>
                {progresso[t.id] === 'ok' && <span className="text-mata">✔ feita</span>}
                {progresso[t.id] === 'erro' && <span className="text-tomate">revisar</span>}
              </span>
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

const PASSOS = [
  ['Leia o final primeiro', 'A última frase diz o que você precisa achar. Sublinhe a grandeza e a unidade pedidas.'],
  ['Liste os dados e converta', 'Anote tudo que o texto dá. km/h → m/s, min → h, g → kg, cm → m. Erro de unidade é a pegadinha nº 1.'],
  ['Ache a fórmula pelo que sobra', 'Veja quais grandezas você tem e qual falta. Só uma fórmula costuma ligar todas elas.'],
  ['Teste o bom senso', 'Carro a 3000 m/s? Chuveiro de 5 W? Se o resultado é absurdo, volte e ache o erro.'],
]

export function Metodo() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="rotulo">como atacar a prova</p>
      <h2 className="font-display text-4xl font-black sm:text-5xl">4 passos pra <span className="marca-texto">qualquer questão</span></h2>
      <p className="mt-3 max-w-2xl text-lg">
        O ENEM raramente quer saber se você decorou. Ele joga uma situação real, dá os números escondidos no texto ou num gráfico e cobra que você escolha a ideia certa.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {PASSOS.map(([t, d], i) => (
          <div key={t} className="carimbo relative bg-white/80 p-5" style={{ transform: `rotate(${[-1, 0.8, -0.6, 1][i]}deg)` }}>
            <span className="absolute -top-5 -left-3 grid h-12 w-12 place-items-center rounded-full border-[2.5px] border-tinta bg-sol font-display text-2xl font-black">{i + 1}</span>
            <h3 className="mt-4 font-display text-xl font-bold">{t}</h3>
            <p className="mt-2 leading-snug">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Conversor() {
  const [kmh, setKmh] = useState(72)
  const [min, setMin] = useState(20)
  const [w, setW] = useState(5500)
  const f = (n, d = 2) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: d })
  const campo = 'w-24 border-2 border-tinta bg-white px-2 py-1 font-mono font-bold outline-none focus:bg-sol/40'
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="carimbo grid gap-6 bg-[#fff3c4] p-6 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="rotulo">cola de bolso</p>
          <h2 className="font-display text-3xl font-black">Conversor <span className="marca-texto">relâmpago</span></h2>
          <p className="mt-2">Digite e veja a conversão que mais derruba gente. Constantes pra deixar à mão: <b>g = 10 m/s²</b>, <b>c = 3×10⁸ m/s</b>, <b>v_som = 340 m/s</b>, <b>1 cal = 4,18 J</b>, <b>1 atm = 10⁵ Pa</b>.</p>
        </div>
        <div className="space-y-3 text-lg">
          <p className="flex flex-wrap items-center gap-2"><input className={campo} type="number" value={kmh} onChange={(e) => setKmh(+e.target.value)} /> km/h = <b className="marca-texto font-mono">{f(kmh / 3.6)} m/s</b> <span className="font-mao text-xl text-tomate">(÷ 3,6)</span></p>
          <p className="flex flex-wrap items-center gap-2"><input className={campo} type="number" value={min} onChange={(e) => setMin(+e.target.value)} /> min = <b className="marca-texto font-mono">{f(min / 60, 3)} h</b> <span className="font-mao text-xl text-tomate">(÷ 60)</span></p>
          <p className="flex flex-wrap items-center gap-2"><input className={campo} type="number" value={w} onChange={(e) => setW(+e.target.value)} /> W = <b className="marca-texto font-mono">{f(w / 1000, 3)} kW</b> <span className="font-mao text-xl text-tomate">(÷ 1000)</span></p>
          <p className="text-sm">Energia: <b>kW × h = kWh</b>. Exemplo acima: {f(w / 1000, 3)} kW × {f(min / 60, 3)} h = <b>{f((w / 1000) * (min / 60), 3)} kWh</b>.</p>
        </div>
      </div>
    </section>
  )
}
