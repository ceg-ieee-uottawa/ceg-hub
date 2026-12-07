import Hero from '../components/Hero'
import Doors from '../components/Doors'
import Join from '../components/Join'

// The front page does one job: say what this is, then hand the visitor to one
// of the three pages. Everything else lives behind a door.
export default function Home() {
  return (
    <>
      <Hero />
      <Doors />
      <Join />
    </>
  )
}
