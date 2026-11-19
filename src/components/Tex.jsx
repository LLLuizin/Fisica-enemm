import React, { useMemo } from 'react'
import katex from 'katex'

export default function Tex({ children, block = false, className = '' }) {
  const html = useMemo(
    () => katex.renderToString(String(children), { displayMode: block, throwOnError: false, strict: false }),
    [children, block]
  )
  const Tag = block ? 'div' : 'span'
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
