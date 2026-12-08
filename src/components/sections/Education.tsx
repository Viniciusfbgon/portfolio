import { FiArrowUpRight } from 'react-icons/fi'
import { certifications, education } from '../../data/profile'
import { SectionHeader } from '../ui/ui'
import './Education.css'

export function Education() {
  return (
    <section id="formacao" className="section education" aria-labelledby="formacao-title">
      <div className="container">
        <SectionHeader id="formacao-title" index="05" label="Formação" title="Formação acadêmica." />

        <ul className="education__list">
          {education.map((item) => (
            <li key={item.course} className="education__row" data-reveal>
              <span className="education__institution">{item.institutionShort}</span>
              <div className="education__course">
                <h3>{item.course}</h3>
                <p>{item.institution}</p>
              </div>
              <span className="mono education__status">
                {item.degree} · {item.status}
              </span>
            </li>
          ))}
        </ul>

        {certifications.length > 0 ? (
          <div className="education__certs" data-reveal>
            <h3 className="mono education__certs-title">Certificações e cursos</h3>
            <ul className="education__list">
              {certifications.map((cert) => (
                <li key={cert.name} className="education__row education__row--compact">
                  <span className="mono education__status">{cert.year ?? ''}</span>
                  <div className="education__course">
                    <h4>
                      {cert.href ? (
                        <a className="link-underline" href={cert.href} target="_blank" rel="noopener noreferrer">
                          {cert.name} <FiArrowUpRight aria-hidden="true" />
                        </a>
                      ) : (
                        cert.name
                      )}
                    </h4>
                    <p>{cert.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}
