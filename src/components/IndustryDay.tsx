import { shared } from '../content'
import { useLang } from '../lib/lang'
import Carousel from './Carousel'
import Split from './Split'

// The pictures from the day, one at a time. Add an entry to
// shared.industryDay and it joins the run.
export default function IndustryDay() {
  const { copy } = useLang()
  const d = copy.industryDay

  return (
    <Split
      id="industry-day"
      index="04 / 04"
      eyebrow={d.eyebrow}
      title={d.title}
      line={d.line}
      media={<Carousel slides={shared.industryDay.photos} alts={d.alts} />}
    />
  )
}
