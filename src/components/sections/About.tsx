import { publicUrl, site } from '../../data/site'
import { SectionHeader } from '../ui/ui'
import './About.css'

const paragraphs = [
  'Sou estudante de Engenharia de Controle e Automação na Universidade Federal de Minas Gerais (UFMG), com interesse no desenvolvimento de sistemas eletrônicos, embarcados e de automação.',
  'Na Fórmula UFMG, participo do desenvolvimento e da validação da eletrônica de um veículo de competição, tendo contato com sensores, sistemas embarcados e integração entre hardware e software.',
  'Minha experiência profissional em infraestrutura Cloud complementa minha formação, proporcionando conhecimentos em redes, programação, automação e arquitetura de sistemas.',
  'Busco desenvolver soluções que conectem diferentes áreas da engenharia, transformando conhecimento técnico em aplicações reais.',
]

const specs = [
  { label: 'Curso', value: 'Eng. de Controle e Automação' },
  { label: 'Instituição', value: 'UFMG' },
  { label: 'Equipe', value: 'Fórmula UFMG · Eletrônica' },
  { label: 'Atuação', value: 'Cloud & DevOps' },
] as const

export function About() {
  return (
    <section id="sobre" className="section about" aria-labelledby="sobre-title">
      <div className="container">
        <SectionHeader id="sobre-title" index="02" label="Sobre" title="Engenharia na prática." />

        <div className="about__grid">
          <figure className="about__figure" data-reveal>
            <div className="about__frame">
              <img
                className="about__photo"
                src={publicUrl(site.photo.src)}
                width={site.photo.width}
                height={site.photo.height}
                alt={site.photo.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="about__caption mono">
              <span>Fig. 02</span>
              <span>Fórmula UFMG — Carro nº 5</span>
            </figcaption>
          </figure>

          <div className="about__content">
            <div className="about__text">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={index === 0 ? 'about__lead' : undefined}
                  data-reveal
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="about__specs" data-reveal>
              {specs.map((spec) => (
                <div key={spec.label} className="about__spec">
                  <dt className="mono">{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
