import { useEffect, useRef } from 'react'
import { Starfield } from './Starfield'
import './About.css'

type AboutProps = {
  photoSrc?: string
  photoAlt?: string
}

export function About({
  photoSrc,
  photoAlt = 'Retrato de Vinicius Freitas',
}: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const revealItems = section.querySelectorAll<HTMLElement>('.about__reveal')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      revealItems.forEach((item) => item.classList.add('about__reveal--visible'))
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        revealItems.forEach((item) => item.classList.add('about__reveal--visible'))
        observer.unobserve(section)
      },
      { threshold: 0.18 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="sobre" className="about" aria-labelledby="about-title">
      <Starfield />
      <div className="about__inner">
        <header className="about__header">
          <p className="about__eyebrow about__reveal">Sobre mim</p>
          <h2 id="about-title" className="about__title about__reveal">
            Entre sistemas e possibilidades
          </h2>
        </header>

        <div className="about__grid">
          <figure className="about__portrait about__reveal">
            {photoSrc ? (
              <img className="about__photo" src={photoSrc} alt={photoAlt} />
            ) : (
              <div className="about__photo-placeholder" role="img" aria-label={photoAlt}>
                <span className="about__photo-initials" aria-hidden="true">VF</span>
              </div>
            )}
          </figure>

          <div className="about__copy">
            <p className="about__paragraph about__reveal">
              Estudante de Engenharia de Controle e Automação na <strong className="about__strong">UFMG</strong> e atualmente atuo como estagiário de Cloud/DevOps na <strong className="about__strong">ForceOneIT</strong>, com foco em computação em nuvem, infraestrutura, automação e tecnologias AWS. Tenho grande interesse pela área de Tecnologia da Informação e busco constantemente evoluir em Cloud, DevOps e Inteligência Artificial, desenvolvendo conhecimentos em automação, infraestrutura escalável e boas práticas de operação.
            </p>
            <p className="about__paragraph about__reveal">
              Também faço parte do <strong className="about__strong">Fórmula UFMG</strong>, no subgrupo de Eletrônica, onde tenho contato com sistemas embarcados, sensores e integração entre hardware e software. Busco oportunidades que me permitam ampliar meus conhecimentos, colaborar com equipes multidisciplinares e contribuir para projetos que envolvam tecnologia, automação, eficiência e soluções escaláveis.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
