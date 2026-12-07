import { shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import { asset } from '../lib/asset'

// Three pictures from the day. Add or remove entries in shared.industryDay
// and the row keeps its shape.
export default function IndustryDay() {
  const { copy } = useLang()
  const d = copy.industryDay

  return (
    <section className="shell py-24 md:py-36">
      <SectionTitle eyebrow={d.eyebrow} title={d.title} line={d.line} />

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {shared.industryDay.photos.map((photo, i) => (
          <Reveal key={photo.id} delay={i * 110}>
            <figure className="overflow-hidden rounded-sm border border-line">
              <img
                src={asset(photo.src)}
                alt={d.alts[photo.id] ?? ''}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover opacity-85 transition duration-700 hover:scale-105 hover:opacity-100"
              />
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
