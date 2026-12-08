import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { navItems, resumeUrl, site } from '../../data/site'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import './Navbar.css'

const sectionIds = navItems.map((item) => item.id)

export function Navbar({ isHome }: { isHome: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const active = useScrollSpy(sectionIds, isHome)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  // Fundo ao rolar + esconde ao descer / reaparece ao subir
  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0

    const update = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      setHidden(y > lastY && y > 320)
      lastY = y
      frame = 0
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // Menu mobile: trava o scroll, fecha no Esc, foco no primeiro link
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }

    const onResize = () => {
      if (window.matchMedia('(min-width: 900px)').matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const close = () => setOpen(false)

  const className = [
    'nav',
    scrolled || !isHome ? 'is-scrolled' : '',
    hidden && !open ? 'is-hidden' : '',
    open ? 'is-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={className}>
      <div className="container nav__bar">
        <a className="nav__brand" href="#inicio" aria-label={`${site.name} — voltar ao início`} onClick={close}>
          VF<span className="accent">.</span>
        </a>

        <nav className="nav__desktop" aria-label="Navegação principal">
          <ul className="nav__list">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  className="nav__link"
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {resumeUrl ? (
            <a className="nav__resume" href={resumeUrl} target="_blank" rel="noopener noreferrer">
              Currículo <FiArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
        </nav>

        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="nav__toggle-label mono" aria-hidden="true">
            {open ? 'Fechar' : 'Menu'}
          </span>
          <span className="nav__toggle-icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div id="menu-mobile" className="nav__panel" inert={!open}>
        <nav className="container nav__panel-inner" aria-label="Navegação principal (mobile)">
          <ol className="nav__panel-list">
            {navItems.map((item, index) => (
              <li key={item.id} style={{ '--i': index }}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  className="nav__panel-link"
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={close}
                >
                  <span className="mono nav__panel-index">{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>

          <div className="nav__panel-footer">
            {resumeUrl ? (
              <a className="nav__panel-meta link-underline" href={resumeUrl} target="_blank" rel="noopener noreferrer">
                Currículo ↗
              </a>
            ) : null}
            {site.links.github ? (
              <a className="nav__panel-meta link-underline" href={site.links.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            ) : null}
          </div>
        </nav>
      </div>
    </header>
  )
}
