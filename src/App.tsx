import type { ReactElement } from 'react'
import { useRoute } from './lib/router'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import CommunityPage from './pages/CommunityPage'
import OpportunitiesPage from './pages/OpportunitiesPage'
import DegreePage from './pages/DegreePage'

// Four pages. Add one: write it, add a line here, and add its entry to
// `pages` in en.ts and fr.ts. The header reads its own list from there.
const pages: Record<string, () => ReactElement> = {
  '/': Home,
  '/community': CommunityPage,
  '/opportunities': OpportunitiesPage,
  '/degree': DegreePage,
}

export default function App() {
  const route = useRoute()
  const Page = pages[route] ?? Home

  return (
    <>
      <Header />
      <main>
        <Page />
      </main>
      <Footer />
    </>
  )
}
