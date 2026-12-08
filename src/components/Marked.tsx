import type { ReactNode } from 'react'

// A heading with one word of it in the brand colour. `mark` has to appear in
// `text` as written; if it does not, the heading is left alone.
export default function marked(text: string, mark?: string): ReactNode {
  const cut = mark ? text.indexOf(mark) : -1
  if (cut < 0 || !mark) return text
  return (
    <>
      {text.slice(0, cut)}
      <span className="text-brand">{mark}</span>
      {text.slice(cut + mark.length)}
    </>
  )
}
