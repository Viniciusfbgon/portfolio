import { useEffect, useRef } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { findProject } from './data/projects'
import { useHashRoute } from './hooks/useHashRoute'
import { useReveal } from './hooks/useReveal'
import { HomePage } from './pages/HomePage'
import { ProjectPage } from './pages/ProjectPage'

export default function App() {
  const route = useHashRoute()
  const project = route.page === 'project' ? findProject(route.slug) : undefined
  const isHome = !project
  const viewKey = project ? `project:${project.slug}` : 'home'
  const previousView = useRef<string | null>(null)

  useReveal(viewKey)

  // Ao abrir o site ou trocar de "página", posiciona a rolagem corretamente
  // (o React renderiza depois do navegador tentar rolar até a âncora).
  useEffect(() => {
    const changedView = previousView.current !== viewKey
    previousView.current = viewKey

    if (project) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const anchor = route.page === 'home' ? route.anchor : null
    if (changedView && anchor) {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    }
  }, [viewKey, project, route])

  return (
    <>
      <a className="skip-link" href="#conteudo" onClick={(event) => {
        event.preventDefault()
        document.getElementById('conteudo')?.focus()
      }}>
        Pular para o conteúdo
      </a>
      <Navbar isHome={isHome} />
      <main id="conteudo" tabIndex={-1}>
        {project ? <ProjectPage key={project.slug} project={project} /> : <HomePage />}
      </main>
      <Footer />
    </>
  )
}
