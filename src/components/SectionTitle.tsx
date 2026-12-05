import Reveal from './Reveal'

// The poster panel opening: red tracked label, big condensed title, red rule.
// Every section uses it, so the rhythm is the same all the way down.
export default function SectionTitle({
  eyebrow,
  title,
  line,
}: {
  eyebrow?: string
  title: string
  line?: string
}) {
  return (
    <Reveal>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[0.9]">{title}</h2>
      <div className="title-rule mt-5" />
      {line && <p className="mt-5 max-w-md text-balance text-muted">{line}</p>}
    </Reveal>
  )
}
