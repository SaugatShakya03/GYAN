// World map — single source of truth for node positions, the data-line path,
// and camera keyframes. All positions in world units on the ground plane (xz).
//
// Camera targets are offset screen-LEFT of each focal model so the model reads
// on the RIGHT half of the screen while the text card sits LEFT (VECTR layout).
// screen-right in world space at the 45° base azimuth ≈ (+0.7, 0, -0.7).

import type { SectionId } from '../lib/store'

export const NODES = {
  hero: { x: 0, z: 0 },
  meridian: { x: -26, z: 14 },
  ask: { x: -46, z: -4 },
  retrieve: { x: -66, z: 12 },
  prove: { x: -88, z: -2 },
  split: { x: -108, z: 12 },
  fork: { x: -130, z: -2 },
} as const

/** main data-line waypoints (y added when the curve is built).
 *  Points near nodes skirt their camera-facing (+x,+z) side so the beam
 *  never travels over a focal building. */
export const LINE_POINTS: [number, number][] = [
  [4, 3],
  [-3, 6.5],
  [-11, 3],
  [-18, 8],
  [-23, 16],
  [-29, 18],
  [-35, 10],
  [-40, 1],
  [-44.5, -1.2],
  [-52, -4.5],
  [-58, 1],
  [-62.5, 9],
  [-63.5, 14.5],
  [-69.5, 15.8],
  [-77, 9],
  [-83, 1.5],
  [-85.8, 0.4],
  [-94, -0.5],
  [-100, 5],
  [-104.5, 12],
  [-106.5, 13.8],
  [-114, 10],
  [-121, 3],
  [-130, -1.4],
]

/** fork endpoints (§8) — kiosks arranged in an arc around the fork hub */
export const FORK_POINTS: [number, number][] = (() => {
  const { x, z } = NODES.fork
  const angles = [-1.95, -1.4, -0.85, -0.3, 0.3, 0.85, 1.4, 1.95]
  return angles.map((a, i) => {
    const r = i % 2 === 0 ? 10.5 : 13.5
    return [x - Math.cos(a) * r, z + Math.sin(a) * r] as [number, number]
  })
})()

export interface CamKey {
  target: [number, number, number]
  zoom: number
  /** azimuth delta from the 45° base, radians */
  az: number
}

const D = (deg: number) => (deg * Math.PI) / 180

export const CAM_KEYS: Record<SectionId, CamKey> = {
  hero: { target: [3, 0, 2], zoom: 28, az: D(0) },
  stakes: { target: [-8, 0, 5], zoom: 26, az: D(7) },
  meridian: { target: [-30.2, 0, 18.2], zoom: 36, az: D(15) },
  ask: { target: [-49.5, 0, -0.5], zoom: 46, az: D(-10) },
  retrieve: { target: [-70.2, 0, 16.2], zoom: 42, az: D(16) },
  prove: { target: [-91.8, 0, 1.8], zoom: 45, az: D(-14) },
  split: { target: [-112.2, 0, 16.2], zoom: 36, az: D(10) },
  evidence: { target: [-118, 0, 4], zoom: 27, az: D(-2) },
  agentic: { target: [-135.6, 0, 3.6], zoom: 21, az: D(-16) },
  outro: { target: [-64, 0, 4], zoom: 11, az: D(6) },
  about: { target: [-64, 0, 4], zoom: 11, az: D(6) },
}
