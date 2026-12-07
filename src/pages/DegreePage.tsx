import PageHead from '../components/PageHead'
import Degree from '../components/Degree'
import Articles from '../components/Articles'
import Join from '../components/Join'
import { useLang } from '../lib/lang'

// The four years, and the writing that explains what they are for.
export default function DegreePage() {
  const { copy } = useLang()
  const page = copy.pages.degree

  return (
    <>
      <PageHead title={page.title} line={page.line} />
      <Degree />
      <Articles />
      <Join />
    </>
  )
}
