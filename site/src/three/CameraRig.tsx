// Camera = the journey phase engine made visible.
// Parks on each checkpoint while its card is up, rides the beam tip during
// travel, and frames a CONSTANT world-span regardless of window size or
// browser magnification (zoom scales with viewport width, unclamped).
import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { journeyAt, scrollState } from '../lib/store'
import { CAM_KEYS } from './map'

const ELEV = 0.615 // ~35°
const DIST = 300
const BASE_AZ = Math.PI / 4

export default function CameraRig() {
  const { camera, size } = useThree()
  const cur = useRef({
    tx: CAM_KEYS.hero.target[0],
    tz: CAM_KEYS.hero.target[2],
    zoom: CAM_KEYS.hero.zoom,
    az: CAM_KEYS.hero.az,
  }).current

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const { p, mouse, reduced, coarse } = scrollState

    let tx: number, tz: number, zoom: number, az: number
    if (reduced) {
      const k = CAM_KEYS.outro
      tx = k.target[0]
      tz = k.target[2]
      zoom = k.zoom
      az = k.az
    } else {
      const j = journeyAt(p)
      const a = CAM_KEYS[j.a]
      const b = CAM_KEYS[j.b]
      tx = THREE.MathUtils.lerp(a.target[0], b.target[0], j.t)
      tz = THREE.MathUtils.lerp(a.target[2], b.target[2], j.t)
      zoom = THREE.MathUtils.lerp(a.zoom, b.zoom, j.t)
      az = THREE.MathUtils.lerp(a.az, b.az, j.t)

      // ride the beam tip mid-travel so the light never leaves the frame
      if (j.travel > 0.001) {
        const w = j.travel * 0.85
        tx = THREE.MathUtils.lerp(tx, scrollState.head.x - 2.5, w)
        tz = THREE.MathUtils.lerp(tz, scrollState.head.z + 2.5, w)
        zoom = THREE.MathUtils.lerp(zoom, Math.max(zoom, 21), w * 0.6)
      }
    }

    // CONSTANT FRAMING: zoom scales linearly with CSS viewport width, so the
    // same world-span is visible at any window size or browser zoom level.
    const zScale = Math.max(size.width / 1440, 0.34)
    zoom *= zScale

    const mx = coarse || reduced ? 0 : mouse.x
    const my = coarse || reduced ? 0 : mouse.y
    const L = 3.2
    cur.tx = THREE.MathUtils.damp(cur.tx, tx + mx * 1.6, L, dt)
    cur.tz = THREE.MathUtils.damp(cur.tz, tz + my * 1.2, L, dt)
    cur.zoom = THREE.MathUtils.damp(cur.zoom, zoom, 2.8, dt)
    cur.az = THREE.MathUtils.damp(cur.az, az + mx * 0.022, 2.6, dt)

    scrollState.focus.x = cur.tx
    scrollState.focus.z = cur.tz

    const azFull = BASE_AZ + cur.az
    const dx = Math.sin(azFull) * Math.cos(ELEV)
    const dy = Math.sin(ELEV)
    const dz = Math.cos(azFull) * Math.cos(ELEV)

    camera.position.set(cur.tx + dx * DIST, dy * DIST, cur.tz + dz * DIST)
    camera.lookAt(cur.tx, 0, cur.tz)
    ;(camera as THREE.OrthographicCamera).zoom = cur.zoom
    camera.updateProjectionMatrix()
    ;(window as unknown as Record<string, unknown>).__cam = {
      zoom: cur.zoom,
      tx: cur.tx,
      tz: cur.tz,
      pSeen: p,
      sizeW: size.width,
    }
  })

  return null
}
