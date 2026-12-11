import PageHead from '../components/PageHead'
import Clip from '../components/Clip'
import Built from '../components/Built'
import Opportunities from '../components/Opportunities'
import Join from '../components/Join'
import marked from '../components/Marked'
import { shared } from '../content'
import { useLang } from '../lib/lang'

// The companies first, because that is what the degree is for, then
// everything around us that a computer engineer here can walk into.
export default function OpportunitiesPage() {
  const { copy } = useLang()
  const page = copy.pages.opportunities

  return (
    <>
      <PageHead
        title={marked(page.title, page.mark)}
        line={page.line}
        media={
          <Clip
            src={shared.opportunitiesHero.video}
            poster={shared.opportunitiesHero.poster}
            sound
          />
        }
      />
      <Built />
      <Opportunities />
      <Join />
    </>
  )
}
