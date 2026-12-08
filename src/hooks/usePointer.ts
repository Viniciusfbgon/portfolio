import { useRef, useEffect } from 'react'

/**
 * Rastreia o mouse em coordenadas normalizadas (0..1, com Y invertido para
 * bater com o sistema do WebGL) e aplica LERP a cada frame.
 *
 * O lerp é o que impede o efeito de ficar nervoso: em vez de mandar a
 * posição crua do cursor para o shader, a gente persegue essa posição
 * devagar. `damping = 0.05` significa "ande 5% da distância restante por
 * frame" — dá uma inércia suave, como se a fumaça tivesse peso.
 *
 * Retorna uma ref (não state) de propósito: atualizar state a 60fps
 * causaria re-render da árvore React inteira a cada movimento do mouse.
 */
export function usePointer(damping = 0.05) {
  const current = useRef({ x: 0.5, y: 0.5 })
  const target = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX / window.innerWidth
      target.current.y = 1 - e.clientY / window.innerHeight
    }

    // ao sair da janela, volta suavemente para o centro
    const onLeave = () => {
      target.current.x = 0.5
      target.current.y = 0.5
    }

    let raf = 0
    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * damping
      current.current.y += (target.current.y - current.current.y) * damping
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [damping])

  return current
}
