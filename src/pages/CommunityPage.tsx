import CommunityHero from '../components/CommunityHero'
import Gallery from '../components/Gallery'
import Team from '../components/Team'
import Events from '../components/Events'
import Workshops from '../components/Workshops'
import Conference from '../components/Conference'
import IndustryDay from '../components/IndustryDay'
import RiscV from '../components/RiscV'
import Join from '../components/Join'

// Everything the chapter does and everyone who does it, in the order a
// stranger needs it: the work first, then the people, then what is next, then
// the four things we run.
export default function CommunityPage() {
  return (
    <>
      <CommunityHero />
      <Gallery />
      <Team />
      <Events />
      <Workshops />
      <Conference />
      <IndustryDay />
      <RiscV />
      <Join />
    </>
  )
}
