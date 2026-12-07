import Reveal from './Reveal'

// The block at the top of a page: the page's own title, big, with its line.
export default function PageHead({ title, line }: { title: string; line: string }) {
  return (
    <header className="shell pb-4 pt-32 md:pt-40">
      <Reveal>
        <h1 className="max-w-4xl font-display text-[clamp(2.25rem,6.5vw,5rem)] font-bold leading-[0.95]">
          {title}
        </h1>
        <div className="title-rule mt-6" />
        <p className="mt-6 max-w-xl text-balance text-lg text-muted">{line}</p>
      </Reveal>
    </header>
  )
}
