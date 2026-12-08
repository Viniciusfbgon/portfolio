import type { ReactNode } from 'react'
import { FiArrowUpRight, FiFileText, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { getContactLinks, type ContactKind } from '../../data/site'
import { AccentText } from '../ui/ui'
import './Contact.css'

const icons: Record<ContactKind, ReactNode> = {
  linkedin: <FiLinkedin />,
  github: <FiGithub />,
  email: <FiMail />,
  resume: <FiFileText />,
}

export function Contact() {
  const links = getContactLinks()

  return (
    <section id="contato" className="section contact" aria-labelledby="contato-title">
      <div className="contact__grid" aria-hidden="true" />
      <div className="container contact__inner">
        <div className="contact__rule mono" data-reveal>
          <span>
            <span className="accent">06</span> / Contato
          </span>
          <span className="contact__status">
            <span className="contact__dot" aria-hidden="true" /> Aberto a oportunidades
          </span>
        </div>

        <h2 id="contato-title" className="contact__title" data-reveal>
          <AccentText text="Vamos construir algo." />
        </h2>

        <div className="contact__body">
          <p className="contact__description" data-reveal>
            Aberto a novas oportunidades, projetos e conexões nas áreas de engenharia, eletrônica,
            automação e tecnologia.
          </p>

          <ul className="contact__links" data-reveal style={{ '--reveal-delay': '80ms' }}>
            {links.map((link) => (
              <li key={link.kind}>
                <a
                  className="contact__link"
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(link.download ? { download: link.download } : {})}
                >
                  <span className="contact__link-icon" aria-hidden="true">
                    {icons[link.kind]}
                  </span>
                  <span className="contact__link-label">{link.label}</span>
                  <span className="contact__link-value mono">{link.value}</span>
                  <FiArrowUpRight className="contact__link-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
