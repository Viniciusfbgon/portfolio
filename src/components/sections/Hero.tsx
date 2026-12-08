import { FiArrowDown } from 'react-icons/fi'
import { publicUrl, resumeUrl, site } from '../../data/site'
import { ButtonLink } from '../ui/ui'
import './Hero.css'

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
            {/* Coloque o PDF em public/curriculo.pdf */}
            <ButtonLink href={resumeUrl ?? publicUrl('curriculo.pdf')} variant="ghost" external icon={false}>
              Currículo
            </ButtonLink>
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
        </figure>
      </div>
    </section>
  )
}
