import { shared } from '../content'
import { useLang } from '../lib/lang'
import Carousel from './Carousel'
import Reveal from './Reveal'
import Section from './Section'
import SectionTitle from './SectionTitle'

// The pictures from the day, one at a time. Add an entry to
// shared.industryDay and it joins the run.
export default function IndustryDay() {
  const { copy } = useLang()
  const d = copy.industryDay

  return (
    <Section id="industry-day" band>
      <div className="shell">
        <SectionTitle eyebrow={d.eyebrow} title={d.title} line={d.line} />

        <Reveal delay={120}>
          <div className="mt-10 max-w-2xl">
            <Carousel slides={shared.industryDay.photos} alts={d.alts} />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
