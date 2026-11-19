import React, { useState } from 'react'

export default function Tabs({ abas, children }) {
  const [i, setI] = useState(0)
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        {abas.map((a, k) => (
          <button
            key={a}
            onClick={() => setI(k)}
            className={`border-2 border-tinta px-3 py-1 text-sm font-bold transition-colors ${
              i === k ? 'bg-tinta text-papel shadow-none' : 'bg-papel shadow-carimbo2 hover:bg-sol'
            }`}
          >
            {a}
          </button>
        ))}
      </div>
      {React.Children.toArray(children)[i]}
    </div>
  )
}
