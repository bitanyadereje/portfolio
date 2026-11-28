import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import Stub from './components/sections/Stub'
import { navItems } from './data/profile'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        {navItems.map((n) => (
          <Stub key={n.id} id={n.id} label={n.label} />
        ))}
      </main>
    </>
  )
}
