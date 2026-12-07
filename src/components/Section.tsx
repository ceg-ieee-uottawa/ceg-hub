import type { ReactNode } from 'react'

// Every section on the site goes through here, so the rhythm is set in one
// place. `band` lifts a section onto a darker panel between hairlines, which
// is what stops a long page reading as one grey stretch. Alternate them.
export default function Section({
  id,
  band = false,
  tight = false,
  children,
  className = '',
}: {
  id?: string
  band?: boolean
  tight?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={`relative ${tight ? 'py-12 md:py-16' : 'py-16 md:py-24'} ${
        band ? 'border-y border-line bg-surface/40' : ''
      } ${className}`}
    >
      {children}
    </section>
  )
}
