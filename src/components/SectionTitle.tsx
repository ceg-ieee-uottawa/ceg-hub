import Reveal from './Reveal'

// The poster panel opening: red tracked label, big condensed title, red rule.
// Every section uses it, so the rhythm is the same all the way down. `mark`
// is a word inside the title that takes the red.
export default function SectionTitle({
  eyebrow,
  title,
  line,
  mark,
}: {
  eyebrow?: string
  title: string
  line?: string
  mark?: string
}) {
  const cut = mark ? title.indexOf(mark) : -1
  const heading =
    cut < 0 ? (
      title
    ) : (
      <>
        {title.slice(0, cut)}
        <span className="text-brand">{mark}</span>
        {title.slice(cut + mark!.length)}
      </>
    )

  return (
    <Reveal>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="font-display text-[clamp(1.9rem,5vw,3.6rem)] font-semibold leading-[1.02]">
        {heading}
      </h2>
      <div className="title-rule mt-5" />
      {line && <p className="mt-5 max-w-md text-balance text-muted">{line}</p>}
    </Reveal>
  )
}
