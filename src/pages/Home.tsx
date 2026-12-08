import Hero from '../components/Hero'
import Conference from '../components/Conference'
import Doors from '../components/Doors'
import Join from '../components/Join'

// The front page says what this is, gives the conference its own place at the
// top, then hands the visitor to one of the three pages.
export default function Home() {
  return (
    <>
      <Hero />
      <Conference />
      <Doors />
      <Join />
    </>
  )
}
