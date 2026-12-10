import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import Hero from './components/sections/Hero'
import Path from './components/sections/Path'
import Stack from './components/sections/Stack'
import Work from './components/sections/Work'
import Cursor from './components/ui/Cursor'
import ScrollProgress from './components/ui/ScrollProgress'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Path />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
