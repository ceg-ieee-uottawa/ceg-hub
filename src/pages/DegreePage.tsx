import PageHead from '../components/PageHead'
import Clip from '../components/Clip'
import Degree from '../components/Degree'
import Faculty from '../components/Faculty'
import Articles from '../components/Articles'
import Campus from '../components/Campus'
import { shared } from '../content'
import { useLang } from '../lib/lang'
import marked from '../components/Marked'

// The four years, the people who teach them, and the writing that explains
// what they are for. The building runs into the invitation, which runs into
// the footer.
export default function DegreePage() {
  const { copy } = useLang()
  const page = copy.pages.degree

  return (
    <>
      <PageHead
        title={marked(page.title, page.mark)}
        sub={page.sub}
        line={page.line}
        media={<Clip src={shared.degreeHero.video} poster={shared.degreeHero.poster} />}
      />
      <Degree />
      <Faculty />
      <Articles />
      <Campus />
    </>
  )
}
