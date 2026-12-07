import Header from './components/Header'
import Hero from './components/Hero'
import Pillars from './components/Pillars'
import Conference from './components/Conference'
import IndustryDay from './components/IndustryDay'
import Program from './components/Program'
import Community from './components/Community'
import IndustryHere from './components/IndustryHere'
import Gallery from './components/Gallery'
import Articles from './components/Articles'
import Events from './components/Events'
import Join from './components/Join'
import Footer from './components/Footer'

// The whole page, in the order a visitor meets it. Two halves: what we run,
// then what being a computer engineer here means.
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pillars />
        <Conference />
        <IndustryDay />
        <Program />
        <Community />
        <IndustryHere />
        <Gallery />
        <Articles />
        <Events />
        <Join />
      </main>
      <Footer />
    </>
  )
}
