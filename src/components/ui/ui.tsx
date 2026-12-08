import type { ReactNode } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import './ui.css'

/** Título cujo ponto final é pintado com a cor de destaque. */
export function AccentText({ text }: { text: string }) {
  if (!text.endsWith('.')) return <>{text}</>
  return (
    <>
      {text.slice(0, -1)}
      <span className="accent">.</span>
    </>
  )
}

type SectionHeaderProps = {
  id: string
  index: string
  label: string
  title: string
  intro?: ReactNode
}

/** Cabeçalho padrão das seções: régua técnica numerada + título + introdução. */
export function SectionHeader({ id, index, label, title, intro }: SectionHeaderProps) {
  return (
    <header className="section-header">
      <div className="section-header__rule" data-reveal>
        <span className="mono">
          <span className="accent">{index}</span> / {label}
        </span>
        <span className="section-header__line" aria-hidden="true" />
      </div>
      <div className="section-header__body">
        <h2 id={id} className="section-header__title" data-reveal>
          <AccentText text={title} />
        </h2>
        {intro ? (
          <p className="section-header__intro" data-reveal style={{ '--reveal-delay': '80ms' }}>
            {intro}
          </p>
        ) : null}
      </div>
    </header>
  )
}

type ButtonLinkProps = {
  href: string
  variant?: 'primary' | 'ghost'
  external?: boolean
  /** Baixa o arquivo com este nome em vez de abrir */
  download?: string
  /** `false` remove o ícone */
  icon?: ReactNode | false
  children: ReactNode
}

export function ButtonLink({ href, variant = 'primary', external = false, download, icon, children }: ButtonLinkProps) {
  return (
    <a
      className={`button button--${variant}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download } : {})}
    >
      <span>{children}</span>
      {icon === false ? null : (
        <span className="button__icon" aria-hidden="true">
          {icon ?? <FiArrowUpRight />}
        </span>
      )}
    </a>
  )
}

export function TagList({ items, label }: { items: readonly string[]; label?: string }) {
  return (
    <ul className="tag-list" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  )
}
