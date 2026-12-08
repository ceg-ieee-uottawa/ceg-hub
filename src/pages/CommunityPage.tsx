import CommunityHero from '../components/CommunityHero'
import Gallery from '../components/Gallery'
import Team from '../components/Team'
import Conference from '../components/Conference'
import RiscV from '../components/RiscV'
import Workshops from '../components/Workshops'
import IndustryDay from '../components/IndustryDay'
import Events from '../components/Events'
import Join from '../components/Join'
import PageTraces from '../components/PageTraces'

// Everything the chapter does and everyone who does it. The pictures and the
// people come first, then the four things we run, in one numbered run so the
// page reads as a spread rather than four separate pages. The board runs down
// both margins underneath all of it.
export default function CommunityPage() {
  return (
    <div className="relative">
      <PageTraces skip={['team']} />
      <div className="relative z-10">
        <CommunityHero />
        <Gallery />
        <Team />
        <Conference />
        <RiscV />
        <Workshops />
        <IndustryDay />
        <Events />
        <Join />
      </div>
    </div>
  )
}
