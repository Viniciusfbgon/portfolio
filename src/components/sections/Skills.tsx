import { skillDomains } from '../../data/profile'
import { SectionHeader } from '../ui/ui'
import './Skills.css'

export function Skills() {
  return (
    <section id="competencias" className="section skills" aria-labelledby="competencias-title">
      <div className="container">
        <SectionHeader
          id="competencias-title"
          index="04"
          label="Competências"
          title="Ferramentas e conhecimentos."
          intro="Organizadas por domínio técnico — do hardware à nuvem."
        />

        <div className="skills__grid">
          {skillDomains.map((domain, index) => (
            <article
              key={domain.number}
              className="skills__domain"
              aria-labelledby={`skill-domain-${domain.number}`}
              data-reveal
              style={{ '--reveal-delay': `${index * 80}ms` }}
            >
              <span className="mono skills__number">{domain.number} /</span>
              <h3 id={`skill-domain-${domain.number}`} className="skills__title">
                {domain.title}
              </h3>
              <ul className="skills__list">
                {domain.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
