import { useEffect, useState } from 'react'

/**
 * Roteamento mínimo por hash, compatível com GitHub Pages e sem dependências.
 *   #/projetos/<slug>  → página do projeto
 *   qualquer outro     → home (o hash vira a âncora da seção)
 */
export type Route =
  | { page: 'home'; anchor: string | null }
  | { page: 'project'; slug: string }

const PROJECT_ROUTE = /^#\/projetos\/([\w-]+)\/?$/

function parse(hash: string): Route {
  const match = PROJECT_ROUTE.exec(hash)
  if (match) return { page: 'project', slug: match[1] }
  const anchor = hash.replace(/^#\/?/, '')
  return { page: 'home', anchor: anchor || null }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
