import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi'
import type { GalleryImage } from '../../data/projects'
import { publicUrl } from '../../data/site'
import './Carousel.css'

type CarouselProps = {
  images: readonly GalleryImage[]
  label: string
}

/**
 * Carrossel acessível baseado em scroll-snap: arrastar/deslizar funciona
 * nativamente; setas, pontos e teclado (← →) também navegam.
 */
export function Carousel({ images, label }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const total = images.length

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current
      if (!track) return
      const next = (index + total) % total
      track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' })
    },
    [total],
  )

  // Sincroniza o índice com a rolagem (inclusive quando o usuário desliza)
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setCurrent(Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)))
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(current + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(current - 1)
    }
  }

  const active = images[current] ?? images[0]

  return (
    <section className="carousel" aria-roledescription="carrossel" aria-label={label}>
      <div
        ref={trackRef}
        className="carousel__track"
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-label={`${label}: use as setas do teclado para navegar`}
      >
        {images.map((image, index) => (
          <figure
            key={image.src}
            className="carousel__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${total}: ${image.caption}`}
            aria-hidden={index !== current}
          >
            <img
              src={publicUrl(image.src)}
              alt={image.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
            />
          </figure>
        ))}
      </div>

      <div className="carousel__bar">
        <p className="carousel__caption" aria-live="polite">
          <span className="mono carousel__count">
            <span className="accent">{String(current + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
          </span>
          <span>{active.caption}</span>
        </p>

        <div className="carousel__controls">
          <a
            className="carousel__button"
            href={publicUrl(active.src)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir imagem em tamanho original"
          >
            <FiMaximize2 aria-hidden="true" />
          </a>
          <button className="carousel__button" type="button" onClick={() => goTo(current - 1)} aria-label="Imagem anterior">
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button className="carousel__button" type="button" onClick={() => goTo(current + 1)} aria-label="Próxima imagem">
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="carousel__dots">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className="carousel__dot"
            aria-label={`Ir para a imagem ${index + 1}: ${image.caption}`}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  )
}
