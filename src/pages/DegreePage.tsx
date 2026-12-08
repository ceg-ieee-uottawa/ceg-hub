import PageHead from '../components/PageHead'
import Degree from '../components/Degree'
import Faculty from '../components/Faculty'
import Articles from '../components/Articles'
import Join from '../components/Join'
import Campus from '../components/Campus'
import { useLang } from '../lib/lang'

// The four years, the people who teach them, and the writing that explains
// what they are for. The building runs into the invitation, which runs into
// the footer.
export default function DegreePage() {
  const { copy } = useLang()
  const page = copy.pages.degree

  return (
    <>
      <PageHead title={page.title} line={page.line} />
      <Degree />
      <Faculty />
      <Articles />
      <Campus />
      <Join />
    </>
  )
}
