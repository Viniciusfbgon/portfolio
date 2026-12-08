import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import { publicUrl, resumeUrl, site } from '../../data/site'
import { ButtonLink } from '../ui/ui'
import './Hero.css'

const facts = [
  { index: '01', label: 'Formação', value: 'UFMG' },
  { index: '02', label: 'Engenharia', value: 'Fórmula UFMG' },
  { index: '03', label: 'Experiência', value: 'ForceOne' },
] as const

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow mono hero__enter" style={{ '--enter': 0 }}>
            <span className="hero__eyebrow-mark" aria-hidden="true" />
            Engineering · Technology · Innovation
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span className="hero__line-inner" style={{ '--enter': 1 }}>Vinicius</span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner" style={{ '--enter': 2 }}>
                Freitas<span className="accent">.</span>
              </span>
            </span>
          </h1>

          <p className="hero__subtitle hero__enter" style={{ '--enter': 3 }}>
            Construindo soluções entre hardware e software.
          </p>
          <p className="hero__description hero__enter" style={{ '--enter': 4 }}>
            Estudante de Engenharia de Controle e Automação na UFMG, com interesse em eletrônica,
            sistemas embarcados, automação e integração entre hardware e software.
          </p>

          <div className="hero__actions hero__enter" style={{ '--enter': 5 }}>
            <ButtonLink href="#projetos" icon={<FiArrowDown />}>
              Explorar projetos
            </ButtonLink>
            {resumeUrl ? (
              <ButtonLink href={resumeUrl} variant="ghost" external icon={<FiArrowUpRight />}>
                Currículo
              </ButtonLink>
            ) : null}
          </div>
        </div>

        <figure className="hero__figure hero__enter" style={{ '--enter': 3 }}>
          <div className="hero__frame">
            <img
              className="hero__photo"
              src={publicUrl(site.photo.src)}
              width={site.photo.width}
              height={site.photo.height}
              alt={site.photo.alt}
              fetchPriority="high"
              decoding="async"
            />
            <span className="hero__corner hero__corner--tl" aria-hidden="true" />
            <span className="hero__corner hero__corner--tr" aria-hidden="true" />
            <span className="hero__corner hero__corner--bl" aria-hidden="true" />
            <span className="hero__corner hero__corner--br" aria-hidden="true" />
          </div>
          <figcaption className="hero__caption mono">
            <span>Fig. 01</span>
            <span className="hero__caption-rule" aria-hidden="true" />
            <span>Fórmula UFMG</span>
          </figcaption>
        </figure>
      </div>

      <div className="container">
        <ul className="hero__facts" aria-label="Resumo">
          {facts.map((fact, index) => (
            <li key={fact.index} className="hero__fact hero__enter" style={{ '--enter': 6 + index }}>
              <span className="mono hero__fact-label">
                <span className="accent">{fact.index}</span> / {fact.label}
              </span>
              <span className="hero__fact-value">{fact.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
