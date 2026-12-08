/**
 * Dados pessoais e links do site — fonte única.
 *
 * Links com valor `null` não aparecem na interface. Para ativar:
 * - resume: coloque o PDF em `public/` (ex.: `public/curriculo.pdf`) e use 'curriculo.pdf'
 * - linkedin: URL completa do perfil
 * - email: endereço de e-mail
 */

export type SiteLinks = {
  github: string | null
  linkedin: string | null
  email: string | null
  /** Caminho relativo à pasta `public/` */
  resume: string | null
}

const links: SiteLinks = {
  github: 'https://github.com/Viniciusfbgon',
  linkedin: 'https://www.linkedin.com/in/vin%C3%ADcius-gon%C3%A7alves-6905632b2/',
  email: null,
  resume: 'curriculo.pdf',
}

export const site = {
  name: 'Vinicius Freitas',
  url: 'https://viniciusfbgon.github.io/portfolio/',
  /** Foto da seção Sobre ("Engenharia na prática") */
  aboutPhoto: {
    src: 'foto-escola-engenharia.jpg',
    width: 1200,
    height: 1600,
    alt: 'Vinicius Freitas em frente ao painel da Escola de Engenharia da UFMG',
  },
  photo: {
    src: 'foto-perfil.jpeg',
    width: 1328,
    height: 996,
    alt: 'Vinicius Freitas sentado no cockpit do carro número 5 da Fórmula UFMG',
  },
  links,
}

/** Resolve um arquivo da pasta `public/` respeitando o `base` do Vite. */
export const publicUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const resumeUrl = site.links.resume ? publicUrl(site.links.resume) : null

/** Nome do arquivo salvo quando o visitante baixa o currículo */
export const resumeFileName = 'CV-Vinicius-Freitas.pdf'

export type NavItem = { id: string; label: string }

export const navItems: readonly NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'contato', label: 'Contato' },
]

export type ContactKind = 'linkedin' | 'github' | 'email' | 'resume'

export type ContactLink = {
  kind: ContactKind
  label: string
  value: string
  href: string
  external: boolean
  /** Quando definido, o link baixa o arquivo com este nome */
  download?: string
}

/** Lista de contatos disponíveis, na ordem: GitHub, LinkedIn, E-mail, Currículo. */
export function getContactLinks(): ContactLink[] {
  const { linkedin, github, email } = site.links
  const links: ContactLink[] = []

  if (github) {
    links.push({ kind: 'github', label: 'GitHub', value: handleFromUrl(github), href: github, external: true })
  }
  if (linkedin) {
    links.push({ kind: 'linkedin', label: 'LinkedIn', value: handleFromUrl(linkedin), href: linkedin, external: true })
  }
  if (email) {
    links.push({ kind: 'email', label: 'E-mail', value: email, href: `mailto:${email}`, external: false })
  }
  if (resumeUrl) {
    links.push({ kind: 'resume', label: 'Currículo', value: 'Baixar PDF', href: resumeUrl, external: false, download: resumeFileName })
  }

  return links
}

function handleFromUrl(url: string) {
  const parts = url.replace(/\/+$/, '').split('/')
  const handle = parts[parts.length - 1] ?? url
  try {
    return decodeURIComponent(handle) // %C3%AD → í
  } catch {
    return handle
  }
}
