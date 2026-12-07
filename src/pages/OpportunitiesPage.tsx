import PageHead from '../components/PageHead'
import Opportunities from '../components/Opportunities'
import Built from '../components/Built'
import Join from '../components/Join'
import { useLang } from '../lib/lang'

// Everything around us that a computer engineer here can walk into. Other
// people run these, so every card is a card and a link and nothing more.
export default function OpportunitiesPage() {
  const { copy } = useLang()
  const page = copy.pages.opportunities

  return (
    <>
      <PageHead title={page.title} line={page.line} />
      <Opportunities />
      <Built />
      <Join />
    </>
  )
}
