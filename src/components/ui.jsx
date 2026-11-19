import React from 'react'

export function Slider({ label, value, min, max, step = 1, unit = '', onChange, color = '#d94f30' }) {
  return (
    <label className="block">
      <div className="mb-1 flex items-baseline justify-between font-bold">
        <span className="text-sm">{label}</span>
        <span className="font-mono text-sm" style={{ color }}>
          {Number.isInteger(step) ? value : Number(value).toFixed(step < 0.1 ? 2 : 1)} {unit}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} />
    </label>
  )
}

export function SimFrame({ titulo, dica, children, controles, leitura }) {
  return (
    <div className="carimbo relative bg-white/70">
      <div className="flex items-center justify-between border-b-2 border-tinta bg-tinta px-4 py-2 text-papel">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-tomate" />
          <span className="h-3 w-3 rounded-full bg-sol" />
          <span className="h-3 w-3 rounded-full bg-mata" />
          <span className="ml-2 font-mono text-xs uppercase tracking-widest">{titulo}</span>
        </div>
        <span className="font-mao text-lg text-sol">mexe aí!</span>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
      {(controles || leitura) && (
        <div className="grid gap-5 border-t-2 border-dashed border-tinta/40 p-4 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4">{controles}</div>
          <div className="rounded-sm border-2 border-tinta bg-sol/40 p-3 text-sm leading-relaxed">{leitura}</div>
        </div>
      )}
      {dica && (
        <p className="border-t-2 border-tinta bg-papel2 px-4 py-2 font-mao text-xl leading-tight text-tomate">
          ✎ {dica}
        </p>
      )}
    </div>
  )
}

export function Valor({ label, v, unit, destaque }) {
  return (
    <div className="flex items-baseline justify-between border-b border-dashed border-tinta/40 py-1">
      <span>{label}</span>
      <span className={`font-mono font-bold ${destaque ? 'marca-texto' : ''}`}>
        {v} <span className="text-xs font-normal">{unit}</span>
      </span>
    </div>
  )
}
