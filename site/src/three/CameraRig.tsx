// Drives the orthographic camera along per-section keyframes with damping,
// a dwell ease (camera settles while text plays), and mouse-parallax jiggle.
import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { dwellEase, scrollState, spanAt } from '../lib/store'
import { CAM_KEYS } from './map'

const ELEV = 0.615 // ~35°
const DIST = 220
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
      const span = spanAt(p)
      const a = CAM_KEYS[span.a]
      const b = CAM_KEYS[span.b]
      const t = dwellEase(span.t)
      tx = THREE.MathUtils.lerp(a.target[0], b.target[0], t)
      tz = THREE.MathUtils.lerp(a.target[2], b.target[2], t)
      zoom = THREE.MathUtils.lerp(a.zoom, b.zoom, t)
      az = THREE.MathUtils.lerp(a.az, b.az, t)
    }

    // responsive zoom: keep world width sensible on smaller screens
    const zScale = THREE.MathUtils.clamp(size.width / 1440, 0.58, 1.12)
    zoom *= zScale

    // mouse jiggle (desktop only)
    const mx = coarse || reduced ? 0 : mouse.x
    const my = coarse || reduced ? 0 : mouse.y
    const jx = mx * 1.6
    const jz = my * 1.2
    const jaz = mx * 0.022

    const L = 3.2
    cur.tx = THREE.MathUtils.damp(cur.tx, tx + jx, L, dt)
    cur.tz = THREE.MathUtils.damp(cur.tz, tz + jz, L, dt)
    cur.zoom = THREE.MathUtils.damp(cur.zoom, zoom, 2.8, dt)
    cur.az = THREE.MathUtils.damp(cur.az, az + jaz, 2.6, dt)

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
    // debug tap for tooling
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
