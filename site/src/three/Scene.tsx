import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, advance, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import World from './World'
import CameraRig from './CameraRig'
import { journeyAt, scrollState } from '../lib/store'
import { PAL } from '../lib/palette'

/** bloom breathes up whenever the beam is parked at a checkpoint */
function targetBloom(p: number): number {
  const j = journeyAt(p)
  if (j.active >= 0 && j.travel < 0.1) return 0.85
  if (j.travel > 0.1) return 0.5
  return 0.3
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
        <color attach="background" args={[PAL.bg]} />
        <World />
        <CameraRig />
        {!reduced && !coarse && <Effects />}
      </Canvas>
      <div className="vignette" />
    </div>
  )
}
