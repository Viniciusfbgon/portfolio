import { useEffect, useRef } from 'react'

type StarfieldProps = {
  density?: number
  speed?: number
  parallax?: boolean
  shootingStars?: boolean
}

type Star = {
  x: number
  y: number
  radius: number
  opacity: number
  phase: number
  twinkleSpeed: number
  driftX: number
  driftY: number
  layer: 0 | 1 | 2
  glow: boolean
}

type ShootingStar = {
  x: number
  y: number
  length: number
  progress: number
  velocity: number
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export function Starfield({
  density = 9000,
  speed = 1,
  parallax = true,
  shootingStars = true,
}: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = canvas?.parentElement
    if (!canvas || !section) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let width = 0
    let height = 0
    let stars: Star[] = []
    let shootingStar: ShootingStar | null = null
    let animationFrame = 0
    let shootingTimer = 0
    let visible = false
    let running = false
    let previousTime = 0
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }

    const buildStars = () => {
      const count = clamp(Math.round((width * height) / Math.max(density, 1)), 90, 320)
      const glowIndices = new Set<number>()
      const glowCount = Math.min(count, 5 + Math.floor(Math.random() * 4))

      while (glowIndices.size < glowCount) {
        glowIndices.add(Math.floor(Math.random() * count))
      }

      stars = Array.from({ length: count }, (_, index) => {
        const roll = Math.random()
        const layer: 0 | 1 | 2 = roll < 0.5 ? 0 : roll < 0.82 ? 1 : 2
        const scale = [0.68, 0.9, 1.15][layer]
        const angle = Math.random() * Math.PI * 2
        const drift = (0.01 + Math.random() * 0.04) * speed * (0.55 + layer * 0.3)

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: (0.4 + Math.random() * 1.2) * scale,
          opacity: 0.25 + Math.random() * 0.75,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.00025 + Math.random() * 0.00065,
          driftX: Math.cos(angle) * drift,
          driftY: Math.sin(angle) * drift,
          layer,
          glow: glowIndices.has(index),
        }
      })
    }

    const resize = () => {
      const rect = section.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildStars()
      draw(performance.now(), 0)
    }

    const drawStar = (star: Star, time: number, offsetX: number, offsetY: number) => {
      const pulse = 0.72 + Math.sin(star.phase + time * star.twinkleSpeed) * 0.28
      const alpha = clamp(star.opacity * pulse, 0.08, 1)
      const x = star.x + offsetX
      const y = star.y + offsetY

      if (star.glow) {
        const glowRadius = star.radius * 5.5
        const gradient = context.createRadialGradient(x, y, 0, x, y, glowRadius)
        gradient.addColorStop(0, `rgba(226, 240, 255, ${alpha * 0.55})`)
        gradient.addColorStop(0.18, `rgba(205, 226, 255, ${alpha * 0.18})`)
        gradient.addColorStop(1, 'rgba(190, 220, 255, 0)')
        context.fillStyle = gradient
        context.beginPath()
        context.arc(x, y, glowRadius, 0, Math.PI * 2)
        context.fill()
      }

      context.fillStyle = `rgba(225, 238, 255, ${alpha})`
      context.beginPath()
      context.arc(x, y, star.radius, 0, Math.PI * 2)
      context.fill()
    }

    const drawShootingStar = () => {
      if (!shootingStar) return
      const travel = Math.min(width, 760) * shootingStar.progress
      const x = shootingStar.x + travel
      const y = shootingStar.y + travel * 0.34
      const angle = Math.atan2(0.34, 1)
      const tailX = x - Math.cos(angle) * shootingStar.length
      const tailY = y - Math.sin(angle) * shootingStar.length
      const alpha = Math.sin(Math.min(1, shootingStar.progress) * Math.PI)
      const gradient = context.createLinearGradient(tailX, tailY, x, y)
      gradient.addColorStop(0, 'rgba(220, 236, 255, 0)')
      gradient.addColorStop(1, `rgba(235, 246, 255, ${alpha * 0.72})`)
      context.strokeStyle = gradient
      context.lineWidth = 0.8
      context.beginPath()
      context.moveTo(tailX, tailY)
      context.lineTo(x, y)
      context.stroke()
    }

    const draw = (time: number, frameScale: number) => {
      context.clearRect(0, 0, width, height)
      pointer.x += (pointer.targetX - pointer.x) * 0.045
      pointer.y += (pointer.targetY - pointer.y) * 0.045

      stars.forEach((star) => {
        if (frameScale > 0) {
          star.x = (star.x + star.driftX * frameScale + width) % width
          star.y = (star.y + star.driftY * frameScale + height) % height
        }
        const strength = [2.5, 6, 12][star.layer]
        drawStar(star, time, pointer.x * strength, pointer.y * strength)
      })

      if (shootingStar && frameScale > 0) {
        shootingStar.progress += shootingStar.velocity * frameScale
        drawShootingStar()
        if (shootingStar.progress > 1.15) shootingStar = null
      }
    }

    const animate = (time: number) => {
      if (!running) return
      const frameScale = previousTime ? Math.min((time - previousTime) / 16.67, 3) : 1
      previousTime = time
      draw(time, frameScale)
      animationFrame = requestAnimationFrame(animate)
    }

    const start = () => {
      if (reducedMotion || running || !visible) return
      running = true
      previousTime = 0
      animationFrame = requestAnimationFrame(animate)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(animationFrame)
    }

    const scheduleShootingStar = () => {
      if (!shootingStars || reducedMotion) return
      shootingTimer = window.setTimeout(() => {
        shootingStar = {
          x: -120 - Math.random() * 120,
          y: height * (0.08 + Math.random() * 0.34),
          length: 70 + Math.random() * 70,
          progress: 0,
          velocity: 0.005 + Math.random() * 0.003,
        }
        scheduleShootingStar()
      }, 20000 + Math.random() * 20000)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!parallax || !pointerFine) return
      const rect = section.getBoundingClientRect()
      pointer.targetX = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5)
      pointer.targetY = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5)
    }

    const handlePointerLeave = () => {
      pointer.targetX = 0
      pointer.targetY = 0
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) start()
        else stop()
      },
      { rootMargin: '120px 0px' },
    )

    resizeObserver.observe(section)
    intersectionObserver.observe(section)
    if (parallax && pointerFine && !reducedMotion) {
      section.addEventListener('pointermove', handlePointerMove)
      section.addEventListener('pointerleave', handlePointerLeave)
    }
    scheduleShootingStar()

    return () => {
      stop()
      window.clearTimeout(shootingTimer)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      section.removeEventListener('pointermove', handlePointerMove)
      section.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [density, parallax, shootingStars, speed])

  return <canvas ref={canvasRef} className="about__starfield" aria-hidden="true" />
}
