import Header from './components/Header'
import Hero from './components/Hero'
import Pillars from './components/Pillars'
import Conference from './components/Conference'
import IndustryDay from './components/IndustryDay'
import Gallery from './components/Gallery'
import Events from './components/Events'
import Join from './components/Join'
import Footer from './components/Footer'

// the whole page, in the order a visitor meets it
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pillars />
        <Conference />
        <IndustryDay />
        <Gallery />
        <Events />
        <Join />
      </main>
      <Footer />
    </>
  )
}
