import { useEffect } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGithub } from 'react-icons/fi'
import {
  caseSections,
  projectHref,
  projects,
  type CaseBlock,
  type CaseSectionKey,
  type Project,
} from '../data/projects'
import { publicUrl, site } from '../data/site'
import { ProjectMedia } from '../components/sections/Projects'
import { Carousel } from '../components/ui/Carousel'
import { TagList } from '../components/ui/ui'
import './ProjectPage.css'

type ResolvedSection = { key: CaseSectionKey; label: string; blocks: readonly CaseBlock[] }

/** Junta o conteúdo do estudo de caso com o que já existe no resumo do projeto. */
function resolveSections(project: Project): ResolvedSection[] {
  const study = project.caseStudy ?? {}
  return caseSections
    .map(({ key, label }) => {
      let blocks: readonly CaseBlock[] = study[key] ?? []
      if (key === 'links' && project.github) {
        blocks = [...blocks, { type: 'links', links: [{ label: 'Repositório no GitHub', href: project.github }] }]
      }
      return { key, label, blocks }
    })
    .filter((section) => section.blocks.length > 0 || section.key === 'technologies')
}

function Block({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case 'text':
      return <p className="case__text">{block.text}</p>
    case 'list':
      return (
        <ul className="case__list">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'image':
      return (
        <figure className="case__figure">
          <img src={publicUrl(block.src)} alt={block.alt} loading="lazy" decoding="async" />
          {block.caption ? <figcaption className="mono">{block.caption}</figcaption> : null}
        </figure>
      )
    case 'code':
      return (
        <figure className="case__code">
          <figcaption className="mono">{block.caption ?? block.language}</figcaption>
          <pre>
            <code>{block.code}</code>
          </pre>
        </figure>
      )
    case 'links':
      return (
        <ul className="case__links">
          {block.links.map((link) => (
            <li key={link.href}>
              <a className="link-underline" href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <FiArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )
  }
}

export function ProjectPage({ project }: { project: Project }) {
  const sections = resolveSections(project)
  const position = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(position + 1) % projects.length]
  const isStub = sections.length <= 1

  useEffect(() => {
    document.title = `${project.title} — ${site.name}`
    return () => {
      document.title = `${site.name} — Engenharia, Eletrônica e Cloud`
    }
  }, [project])

  return (
    <article className="case" aria-labelledby="case-title">
      <header className="case__hero">
        <div className="container">
          <a className="case__back mono link-underline" href="#projetos">
            <FiArrowLeft aria-hidden="true" /> Todos os projetos
          </a>

          <div className="case__heading">
            <p className="case__meta mono" data-reveal>
              <span className="accent">{project.number}</span>
              <span className="case__meta-rule" aria-hidden="true" />
              {project.category}
            </p>
            <h1 id="case-title" className="case__title" data-reveal>
              {project.title}
            </h1>
            <p className="case__summary" data-reveal style={{ '--reveal-delay': '80ms' }}>
              {project.summary}
            </p>
          </div>

          <dl className="case__specs" data-reveal style={{ '--reveal-delay': '120ms' }}>
            <div>
              <dt className="mono">Categoria</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt className="mono">Tecnologias</dt>
              <dd>{project.technologies.join(' · ')}</dd>
            </div>
            {project.link ? (
              <div>
                <dt className="mono">Link</dt>
                <dd>
                  <a className="link-underline" href={project.link.href} target="_blank" rel="noopener noreferrer">
                    {project.link.label} <FiArrowUpRight aria-hidden="true" />
                  </a>
                </dd>
              </div>
            ) : null}
            {project.github ? (
              <div>
                <dt className="mono">Código</dt>
                <dd>
                  <a className="link-underline" href={project.github} target="_blank" rel="noopener noreferrer">
                    <FiGithub aria-hidden="true" /> GitHub
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>

          {project.gallery && project.gallery.length > 0 ? (
            <div className="case__media case__media--carousel" data-reveal>
              <Carousel images={project.gallery} label={`Fotos do projeto ${project.title}`} />
            </div>
          ) : (
            <div className="case__media pv-host" data-reveal>
              <ProjectMedia project={project} eager />
            </div>
          )}
        </div>
      </header>

      <div className="container case__layout">
        <nav className="case__toc" aria-label="Seções do estudo de caso">
          <p className="mono case__toc-title">Índice</p>
          <ol>
            {sections.map((section, index) => (
              <li key={section.key}>
                <a href={`#/projetos/${project.slug}`} onClick={(event) => {
                  event.preventDefault()
                  document.getElementById(`case-${section.key}`)?.scrollIntoView({ behavior: 'smooth' })
                }}>
                  <span className="mono">{String(index + 1).padStart(2, '0')}</span> {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="case__content">
          {sections.map((section, index) => (
            <section
              key={section.key}
              id={`case-${section.key}`}
              className="case__section"
              aria-labelledby={`case-${section.key}-title`}
              data-reveal
            >
              <h2 id={`case-${section.key}-title`} className="case__section-title">
                <span className="mono accent">{String(index + 1).padStart(2, '0')}</span>
                {section.label}
              </h2>
              <div className="case__section-body">
                {section.key === 'technologies' ? (
                  <TagList items={project.technologies} label="Tecnologias" />
                ) : null}
                {section.blocks.map((block, blockIndex) => (
                  <Block key={blockIndex} block={block} />
                ))}
              </div>
            </section>
          ))}

          {isStub ? (
            <aside className="case__note" data-reveal>
              <span className="mono">Nota</span>
              <p>
                Este estudo de caso está em elaboração. Detalhes de arquitetura, implementação e
                resultados serão publicados aqui, respeitando a confidencialidade da equipe.
              </p>
            </aside>
          ) : null}
        </div>
      </div>

      <footer className="case__next">
        <a className="container case__next-link pv-host" href={projectHref(next.slug)}>
          <span className="mono">Próximo projeto — {next.number}</span>
          <span className="case__next-title">
            {next.title} <FiArrowRight aria-hidden="true" />
          </span>
        </a>
      </footer>
    </article>
  )
}
