import { FiArrowRight, FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { projectHref, projects, type Project } from '../../data/projects'
import { publicUrl } from '../../data/site'
import { ProjectVisual } from '../ui/ProjectVisual'
import { SectionHeader, TagList } from '../ui/ui'
import './Projects.css'

export function ProjectMedia({ project, eager = false }: { project: Project; eager?: boolean }) {
  if (project.image) {
    const { src, alt, fit = 'cover', background, position } = project.image
    return (
      <img
        className={`project-media__img project-media__img--${fit}`}
        src={publicUrl(src)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={background || position ? { background, objectPosition: position } : undefined}
      />
    )
  }
  return <ProjectVisual kind={project.visual} figure={project.number} title={project.title} />
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const href = projectHref(project.slug)
  const titleId = `project-${project.slug}`

  return (
    <article
      className="project pv-host"
      aria-labelledby={titleId}
      data-reveal
      style={{ '--reveal-delay': `${(index % 2) * 90}ms` }}
    >
      <a className="project__media" href={href} tabIndex={-1} aria-hidden="true">
        <ProjectMedia project={project} />
      </a>

      <div className="project__meta mono">
        <span className="accent">{project.number}</span>
        <span className="project__meta-rule" aria-hidden="true" />
        <span>{project.category}</span>
      </div>

      <h3 id={titleId} className="project__title">
        <a href={href}>{project.title}</a>
      </h3>
      <p className="project__summary">{project.summary}</p>

      <TagList items={project.technologies} label={`Tecnologias de ${project.title}`} />

      <div className="project__links">
        <a className="project__link" href={href}>
          <span className="link-underline">Ver detalhes</span>
          <FiArrowRight aria-hidden="true" />
          <span className="sr-only"> de {project.title}</span>
        </a>
        {project.link ? (
          <a className="project__link project__link--muted" href={project.link.href} target="_blank" rel="noopener noreferrer">
            <span className="link-underline">{project.link.label}</span>
            <FiArrowUpRight aria-hidden="true" />
            <span className="sr-only"> de {project.title}</span>
          </a>
        ) : null}
        {project.github ? (
          <a className="project__link project__link--muted" href={project.github} target="_blank" rel="noopener noreferrer">
            <FiGithub aria-hidden="true" />
            <span className="link-underline">GitHub</span>
            <span className="sr-only"> de {project.title}</span>
          </a>
        ) : null}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projetos" className="section projects" aria-labelledby="projetos-title">
      <div className="container">
        <SectionHeader
          id="projetos-title"
          index="01"
          label="Projetos"
          title="Projetos selecionados."
          intro="Da eletrônica à infraestrutura, projetos que conectam conhecimento técnico e aplicações reais."
        />

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
