import { Hero } from './components/hero/Hero'
import { About } from './components/About/About'
import { Contact, Portfolio, Skills } from './components/sections/Sections'

export default function App() {
  return (
    <main>
      <Hero />
      <About photoSrc={`${import.meta.env.BASE_URL}foto-perfil.jpeg`} />
      <Skills />
      <Portfolio />
      <Contact />
    </main>
  )
}
