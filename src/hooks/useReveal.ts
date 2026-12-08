import { useEffect } from 'react'

/**
 * Observa todos os elementos com `data-reveal` e adiciona `.is-visible`
 * quando entram na tela. Um único IntersectionObserver para a página inteira.
 * O CSS (globals.css) só esconde os elementos quando não há prefers-reduced-motion.
 */
export function useReveal(key: string) {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key])
}
