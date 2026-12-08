import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber'
import { ScreenQuad, shaderMaterial } from '@react-three/drei'
import * as THREE from 'three'

import vertexShader from './smoke.vert.glsl'
import fragmentShader from './smoke.frag.glsl'

import { usePointer } from '../../hooks/usePointer'

const SmokeMaterial = shaderMaterial(
  {
    uTime: 0,
    uResolution: new THREE.Vector2(1, 1),
    uMouse: new THREE.Vector2(0.5, 0.5),
    uIntensity: 1,
    uOctaves: 5,
  },
  vertexShader,
  fragmentShader,
)

extend({ SmokeMaterial })

declare module '@react-three/fiber' {
  interface ThreeElements {
    smokeMaterial: THREE.ShaderMaterialParameters & {
      ref?: React.Ref<THREE.ShaderMaterial & Record<string, unknown>>
    }
  }
}

type SmokeUniforms = THREE.ShaderMaterial & {
  uTime: number
  uResolution: THREE.Vector2
  uMouse: THREE.Vector2
  uIntensity: number
  uOctaves: number
}

function SmokePlane({ intensity, isMobile, isCoarse }: { intensity: number; isMobile: boolean; isCoarse: boolean }) {
  const material = useRef<SmokeUniforms>(null)
  const { size, viewport } = useThree()
  const pointer = usePointer(0.05)

  useFrame(({ clock }, delta) => {
    const m = material.current
    if (!m) return
    // Movimento propositalmente lento: a fumaca deriva, em vez de pulsar.
    m.uTime += delta * 0.28
    // size = tamanho do CONTAINER (a hero), nao da janela
    m.uResolution.set(size.width * viewport.dpr, size.height * viewport.dpr)
    if (isCoarse) {
      const t = clock.elapsedTime
      m.uMouse.set(0.5 + 0.28 * Math.sin(t * 0.13), 0.5 + 0.22 * Math.cos(t * 0.09))
    } else {
      m.uMouse.set(pointer.current.x, pointer.current.y)
    }
    m.uIntensity = intensity
    m.uOctaves = isMobile ? 4 : 5
  })

  return (
    <ScreenQuad>
      {/* @ts-expect-error elemento registrado via extend() */}
      <smokeMaterial ref={material} depthTest={false} depthWrite={false} />
    </ScreenQuad>
  )
}

export function SmokeCanvas() {
  const wrapper = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isCoarse, setIsCoarse] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqMobile = window.matchMedia('(max-width: 767px)')
    const mqCoarse = window.matchMedia('(pointer: coarse)')
    const sync = () => {
      setReduced(mqMotion.matches)
      setIsMobile(mqMobile.matches)
      setIsCoarse(mqCoarse.matches)
    }
    sync()
    mqMotion.addEventListener('change', sync)
    mqMobile.addEventListener('change', sync)
    mqCoarse.addEventListener('change', sync)
    return () => {
      mqMotion.removeEventListener('change', sync)
      mqMobile.removeEventListener('change', sync)
      mqCoarse.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    const el = wrapper.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const frameloop = reduced ? 'demand' : visible ? 'always' : 'never'
  const useMobileGpuProfile = isMobile || isCoarse

  return (
    <div
      ref={wrapper}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <Canvas
        dpr={useMobileGpuProfile ? [1, 1.5] : [1, 2]}
        frameloop={frameloop}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        orthographic
        camera={{ position: [0, 0, 1] }}
      >
        <SmokePlane
          intensity={useMobileGpuProfile ? 0.85 : 1}
          isMobile={useMobileGpuProfile}
          isCoarse={isCoarse}
        />
      </Canvas>
    </div>
  )
}
