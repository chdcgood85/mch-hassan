import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { FeaturedWork } from './components/FeaturedWork'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Skills } from './components/Skills'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <FeaturedWork />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
