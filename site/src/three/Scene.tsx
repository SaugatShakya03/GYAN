import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, advance, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import World from './World'
import CameraRig from './CameraRig'
import { localOf, scrollState } from '../lib/store'

/** bloom peaks on the prove + split beats */
function targetBloom(p: number): number {
  const prove = localOf('prove', p)
  const split = localOf('split', p)
  const peak =
    Math.max(
      prove > 0 && prove < 1 ? Math.sin(prove * Math.PI) : 0,
      split > 0 && split < 1 ? Math.sin(split * Math.PI) : 0,
    ) || 0
  return 0.22 + peak * 0.75
}

function Effects() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null)
  useFrame((_, dt) => {
    if (!ref.current) return
    ref.current.intensity = THREE.MathUtils.damp(
      ref.current.intensity,
      targetBloom(scrollState.p),
      3,
      Math.min(dt, 0.05),
    )
  })
  return (
    <EffectComposer multisampling={2}>
      <Bloom
        ref={ref}
        mipmapBlur
        intensity={0.25}
        luminanceThreshold={1}
        luminanceSmoothing={0.25}
        levels={6}
      />
    </EffectComposer>
  )
}

export default function Scene() {
  const { reduced, coarse } = scrollState
  useEffect(() => {
    // manual frame driver for tooling (hidden-tab verification)
    ;(window as unknown as Record<string, unknown>).__advance = (t: number) =>
      advance(t, true)
  }, [])
  return (
    <div className="canvas-wrap" aria-hidden>
      <Canvas
        orthographic
        dpr={[1, coarse ? 1.5 : 1.75]}
        camera={{ position: [158, 127, 158], zoom: 26, near: -600, far: 1200 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.NoToneMapping,
        }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <color attach="background" args={['#d0e1eb']} />
        <World />
        <CameraRig />
        {!reduced && !coarse && <Effects />}
      </Canvas>
      <div className="vignette" />
    </div>
  )
}
