import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'
import SectionTitle from './SectionTitle'

// Six pictures from the day. Add or remove entries in shared.industryDay and
// the grid keeps its shape.
export default function IndustryDay() {
  const { copy } = useLang()
  const d = copy.industryDay

  return (
    <Section id="industry-day" band>
      <div className="shell">
        <SectionTitle eyebrow={d.eyebrow} title={d.title} line={d.line} />

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
          {shared.industryDay.photos.map((photo, i) => (
            <Reveal key={photo.id} delay={i * 70}>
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
      </div>
    </Section>
  )
}
