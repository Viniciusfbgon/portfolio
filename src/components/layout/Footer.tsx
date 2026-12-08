import { FiArrowUp } from 'react-icons/fi'
import { site } from '../../data/site'
import './Footer.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a className="footer__brand" href="#inicio" aria-label="Voltar ao início">
          VF<span className="accent">.</span>
        </a>
        <p className="footer__copy">
          © {year} {site.name}. Todos os direitos reservados.
        </p>
        <a className="footer__top mono link-underline" href="#inicio">
          Voltar ao topo <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
