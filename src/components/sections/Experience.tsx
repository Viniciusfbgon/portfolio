import { experiences } from '../../data/profile'
import { SectionHeader } from '../ui/ui'
import './Experience.css'

export function Experience() {
  return (
    <section id="experiencia" className="section experience" aria-labelledby="experiencia-title">
      <div className="container">
        <SectionHeader id="experiencia-title" index="03" label="Experiência" title="Experiência e trajetória." />

        <ol className="timeline">
          {experiences.map((item, index) => (
            <li key={item.organization} className="timeline__item" data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
              <div className="timeline__aside">
                <span className="mono timeline__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="mono timeline__period">{item.period}</span>
              </div>

              <span className="timeline__node" aria-hidden="true" />

              <div className="timeline__body">
                <h3 className="timeline__org">{item.organization}</h3>
                <p className="timeline__role">{item.role}</p>
                <ul className="timeline__list">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
