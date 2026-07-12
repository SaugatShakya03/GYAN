// World map — single source of truth for node positions, the data-line path,
// and camera keyframes. All positions in world units on the ground plane (xz).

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

/** main coral data-line waypoints (y added when the curve is built) */
export const LINE_POINTS: [number, number][] = [
  [4, 3],
  [-3, 6.5],
  [-11, 3],
  [-18, 8],
  [-24, 15],
  [-30, 16.5],
  [-35, 10],
  [-40, 1],
  [-46, -3.2],
  [-52, -5],
  [-58, 1],
  [-63, 9],
  [-66, 11.4],
  [-71, 13],
  [-77, 8],
  [-83, 0.5],
  [-88, -1.6],
  [-94, -1],
  [-100, 5],
  [-105, 10.4],
  [-108, 11.4],
  [-114, 9],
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
  hero: { target: [3, 0, 2], zoom: 26, az: D(0) },
  stakes: { target: [-8, 0, 5], zoom: 23, az: D(7) },
  meridian: { target: [-26, 0, 13], zoom: 30, az: D(15) },
  ask: { target: [-46, 0, -3.5], zoom: 40, az: D(-10) },
  retrieve: { target: [-66, 0, 11], zoom: 35, az: D(16) },
  prove: { target: [-88, 0, -2], zoom: 38, az: D(-14) },
  split: { target: [-108, 0, 11], zoom: 31, az: D(10) },
  evidence: { target: [-118, 0, 4], zoom: 25, az: D(-2) },
  agentic: { target: [-130, 0, -1], zoom: 18.5, az: D(-16) },
  outro: { target: [-64, 0, 4], zoom: 10.5, az: D(6) },
  about: { target: [-64, 0, 4], zoom: 10.5, az: D(6) },
}
