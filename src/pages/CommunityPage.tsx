import PageHead from '../components/PageHead'
import Pillars from '../components/Pillars'
import Conference from '../components/Conference'
import IndustryDay from '../components/IndustryDay'
import Team from '../components/Team'
import Gallery from '../components/Gallery'
import Events from '../components/Events'
import Join from '../components/Join'
import { useLang } from '../lib/lang'

// Everything the chapter itself does, and the people who do it.
export default function CommunityPage() {
  const { copy } = useLang()
  const page = copy.pages.community

  return (
    <>
      <PageHead title={page.title} line={page.line} />
      <Pillars />
      <Conference />
      <IndustryDay />
      <Team />
      <Gallery />
      <Events />
      <Join />
    </>
  )
}
