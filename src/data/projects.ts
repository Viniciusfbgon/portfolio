/**
 * Projetos do portfólio.
 *
 * Cada projeto tem um resumo (usado no card da home) e um estudo de caso opcional
 * (`caseStudy`). A página do projeto mostra SOMENTE as seções que tiverem conteúdo,
 * então basta preencher as chaves abaixo conforme o material for ficando disponível.
 *
 * Blocos aceitos em cada seção: texto, lista, imagem, código e links.
 * Imagens: coloque o arquivo em `public/projetos/<slug>/` e use o caminho relativo
 * (ex.: 'projetos/mainboard/pcb.jpg').
 *
 * Importante: não publicar informações confidenciais da equipe, da empresa ou de clientes.
 */

export type ProjectVisualKind = 'mainboard' | 'power' | 'pedal' | 'cloud'

export type CaseBlock =
  | { type: 'text'; text: string }
  | { type: 'list'; items: readonly string[] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'code'; language: string; code: string; caption?: string }
  | { type: 'links'; links: readonly { label: string; href: string }[] }

export const caseSections = [
  { key: 'overview', label: 'Visão geral' },
  { key: 'context', label: 'Contextualização do problema' },
  { key: 'goals', label: 'Objetivos' },
  { key: 'contribution', label: 'Minha contribuição' },
  { key: 'architecture', label: 'Arquitetura do sistema' },
  { key: 'operation', label: 'Funcionamento' },
  { key: 'decisions', label: 'Decisões de engenharia' },
  { key: 'technologies', label: 'Tecnologias utilizadas' },
  { key: 'implementation', label: 'Desenvolvimento e implementação' },
  { key: 'results', label: 'Testes e resultados' },
  { key: 'gallery', label: 'Galeria de imagens' },
  { key: 'links', label: 'Links relacionados' },
] as const

export type CaseSectionKey = (typeof caseSections)[number]['key']

export type Project = {
  slug: string
  number: string
  title: string
  category: string
  summary: string
  technologies: readonly string[]
  visual: ProjectVisualKind
  /** Foto real do projeto (substitui a ilustração quando existir) */
  image?: { src: string; alt: string }
  github?: string
  /** Conteúdo do estudo de caso. A seção `technologies` é gerada a partir de `technologies`. */
  caseStudy?: Partial<Record<CaseSectionKey, readonly CaseBlock[]>>
}

export const projects: readonly Project[] = [
  {
    slug: 'mainboard',
    number: '01',
    title: 'MainBoard | Fórmula UFMG',
    category: 'Sistemas embarcados',
    summary:
      'Comunicação, telemetria e integração entre sistemas eletrônicos de um veículo de competição.',
    technologies: ['ESP32', 'CAN Bus', 'PCB', 'Sistemas embarcados'],
    visual: 'mainboard',
  },
  {
    slug: 'power-distribution-module',
    number: '02',
    title: 'Power Distribution Module',
    category: 'Eletrônica',
    summary:
      'Distribuição, proteção e gerenciamento de energia dos sistemas elétricos de um veículo de competição.',
    technologies: ['PCB', 'Relés', 'MOSFETs', 'Eletrônica automotiva'],
    visual: 'power',
  },
  {
    slug: 'sensores-do-pedal',
    number: '03',
    title: 'Sistema de sensores do pedal',
    category: 'Instrumentação',
    summary:
      'Integração de sensores de posição, redundância e segurança em sistemas eletrônicos veiculares.',
    technologies: ['Sensores Hall', 'Instrumentação', 'Sistemas embarcados'],
    visual: 'pedal',
  },
  {
    slug: 'cloud-automation',
    number: '04',
    title: 'Cloud & Automation',
    category: 'Infraestrutura e automação',
    summary:
      'Projetos relacionados à infraestrutura em nuvem, redes e automação de processos.',
    technologies: ['AWS', 'Python', 'Docker', 'DevOps'],
    visual: 'cloud',
  },
]

export const projectHref = (slug: string) => `#/projetos/${slug}`

export const findProject = (slug: string) => projects.find((project) => project.slug === slug)
