import React from 'react'
import { motion } from 'framer-motion'

const P0 = { x: 215, y: 238 }
const P1 = { x: 478, y: 118 }

function Cena() {
  return (
    <svg viewBox="0 0 700 470" className="w-full" role="img" aria-label="Ilustração do bondinho do Pão de Açúcar, com o mar ao fundo">
      {/* céu e sol */}
      <circle cx="560" cy="96" r="52" fill="#f6d743" stroke="#1b2a41" strokeWidth="4" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6
        return <line key={i} x1={560 + Math.cos(a) * 66} y1={96 + Math.sin(a) * 66} x2={560 + Math.cos(a) * 82} y2={96 + Math.sin(a) * 82} stroke="#1b2a41" strokeWidth="4" strokeLinecap="round" />
      })}
      {/* nuvens */}
      <motion.g animate={{ x: [0, 40, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M70 90 q 0 -26 28 -26 q 10 -22 36 -12 q 30 -8 34 20 q 22 2 20 22 H 76 q -18 -2 -6 -4z" fill="#fff" stroke="#1b2a41" strokeWidth="3.5" strokeLinejoin="round" />
      </motion.g>
      <motion.g animate={{ x: [0, -30, 0] }} transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M330 52 q 0 -18 20 -18 q 8 -16 26 -8 q 22 -4 24 14 q 16 2 14 18 H 336 q -14 -2 -6 -6z" fill="#fff" stroke="#1b2a41" strokeWidth="3.5" strokeLinejoin="round" />
      </motion.g>

      {/* morros ao fundo */}
      <path d="M0 330 Q 70 250 140 300 T 280 290 L 280 400 H 0Z" fill="#8fbf9f" stroke="#1b2a41" strokeWidth="3.5" />
      {/* Morro da Urca */}
      <path d="M120 400 C 130 300 160 232 215 230 C 270 228 300 300 330 400Z" fill="#5fa86b" stroke="#1b2a41" strokeWidth="4" />
      <path d="M170 330 q 20 -30 44 -34 M236 340 q 18 -22 38 -26" fill="none" stroke="#1b2a41" strokeWidth="2.5" opacity=".4" />
      {/* Pão de Açúcar */}
      <path d="M330 400 C 340 260 380 130 480 112 C 560 108 590 250 620 400Z" fill="#7a8a72" stroke="#1b2a41" strokeWidth="4" />
      <path d="M400 330 q 20 -90 60 -150 M520 340 q 10 -80 -4 -150" fill="none" stroke="#1b2a41" strokeWidth="2.5" opacity=".35" />
      <path d="M440 150 q 30 -30 70 -10" fill="none" stroke="#5fa86b" strokeWidth="9" strokeLinecap="round" />
      {/* estações */}
      <rect x="206" y="222" width="22" height="14" fill="#d94f30" stroke="#1b2a41" strokeWidth="3" />
      <rect x="468" y="106" width="22" height="14" fill="#d94f30" stroke="#1b2a41" strokeWidth="3" />

      {/* mar */}
      <rect x="0" y="400" width="700" height="70" fill="#2a7f9e" stroke="#1b2a41" strokeWidth="4" />
      {[0, 1, 2].map((r) => (
        <motion.path key={r} d={`M0 ${420 + r * 18} q 25 -10 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0`} fill="none" stroke="#cfe8f3" strokeWidth="3" strokeLinecap="round"
          animate={{ x: [0, -50] }} transition={{ duration: 4 + r, repeat: Infinity, ease: 'linear' }} />
      ))}

      {/* cabo */}
      <line x1={P0.x} y1={P0.y} x2={P1.x} y2={P1.y} stroke="#1b2a41" strokeWidth="3.5" />

      {/* bondinho */}
      <motion.g
        initial={{ x: P0.x, y: P0.y }}
        animate={{ x: [P0.x, P1.x, P0.x], y: [P0.y, P1.y, P0.y] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      >
        <line x1="-10" y1="0" x2="-10" y2="22" stroke="#1b2a41" strokeWidth="3.5" />
        <line x1="10" y1="0" x2="10" y2="22" stroke="#1b2a41" strokeWidth="3.5" />
        <g transform="translate(0,22)">
          <rect x="-30" y="0" width="60" height="38" rx="5" fill="#f6d743" stroke="#1b2a41" strokeWidth="3.5" />
          <rect x="-24" y="7" width="14" height="14" fill="#cfe8f3" stroke="#1b2a41" strokeWidth="2.5" />
          <rect x="-7" y="7" width="14" height="14" fill="#cfe8f3" stroke="#1b2a41" strokeWidth="2.5" />
          <rect x="10" y="7" width="14" height="14" fill="#cfe8f3" stroke="#1b2a41" strokeWidth="2.5" />
          <circle cx="-26" cy="4" r="0" />
        </g>
      </motion.g>

      {/* anotações à mão */}
      <g className="font-mao" fill="#d94f30" fontSize="25" fontWeight="700">
        <text x="14" y="168">a tensão no cabo</text>
        <text x="14" y="196">segura o peso: T = P</text>
        <path d="M150 204 C 175 226, 190 232, 232 262" fill="none" stroke="#d94f30" strokeWidth="3" strokeLinecap="round" markerEnd="url(#pt)" />
      </g>
      <defs>
        <marker id="pt" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#d94f30" strokeWidth="2.5" strokeLinecap="round" /></marker>
      </defs>
    </svg>
  )
}

export default function Hero() {
  return (
    <header className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-8 pt-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
      <div>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rotulo">
          caderno de física pro ENEM
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
          className="mt-2 font-display text-6xl font-black leading-[0.95] sm:text-8xl">
          Física <br /> <span className="marca-texto">na real.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-6 max-w-xl text-xl leading-relaxed">
          Cada fórmula que cai no ENEM, explicada com coisa que você vê todo dia: o bondinho, o chuveiro, o chute, a ambulância. Aqui você <b>mexe</b>, erra, vê o que acontece e só depois decora.
        </motion.p>
        <div className="mt-7 flex flex-wrap gap-4">
          <a href="#cinematica" className="btn">Começar pelo começo</a>
          <a href="#mapa" className="btn bg-papel">Ver o mapa das matérias</a>
        </div>
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold">
          {['13 matérias', '18 simulações', '13 questões resolvidas', 'zero decoreba cega'].map((x, i) => (
            <span key={x} className="border-2 border-tinta bg-white/70 px-3 py-1" style={{ transform: `rotate(${[-1.5, 1, -0.8, 1.6][i]}deg)` }}>{x}</span>
          ))}
        </div>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="carimbo overflow-hidden bg-[#cfe8f3]">
        <Cena />
      </motion.div>
    </header>
  )
}
