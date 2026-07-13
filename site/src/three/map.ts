// World map — single source of truth for node positions, the beam path,
// port docks and camera keyframes. All positions on the ground plane (xz).
//
// Layout doubles the old spread (0 → -210) so the beam visibly TRAVELS between
// checkpoints. Path language = Option C: flowing arcs on the open road,
// straight geometric docking segments right at each port.

import type { SectionId } from '../lib/store'

export const NODES = {
  hero: { x: 0, z: 0 },
  cp1: { x: -44, z: 18 }, // Meridian hospital
  claude: { x: -70, z: -2 }, // Claude glyph waypoint (no building)
  cp2: { x: -96, z: 16 }, // the Gyan server
  cp3: { x: -134, z: -4 }, // citation ring
  cp4: { x: -172, z: 14 }, // integrations fork
  cp5: { x: -206, z: -2 }, // response with provenance
} as const

/** where the beam DOCKS at each checkpoint (edge of the asset, not its center) */
export const PORTS: [number, number][] = [
  [-40.5, 14.5], // cp1 hospital forecourt
  [-92.5, 12.5], // cp2 server entry
  [-134, -4], // cp3 ring center
  [-172, 14], // cp4 fork hub
  [-206, -2], // cp5 handoff pedestal
]

/** center path: arcs between ports, straight collinear runs at each dock.
 *  (CatmullRom smooths the arcs; duplicated-direction points keep docks straight.) */
export const LINE_POINTS: [number, number][] = [
  // ignition at the hero city
  [4, 2],
  [0, 2.2],
  [-8, 3],
  // sweep to cp1, dock heading west along z=14.5
  [-20, 3.5],
  [-29, 8],
  [-34, 14.5],
  [-40.5, 14.5],
  // exit cp1, arc down through the Claude waypoint
  [-47, 14.5],
  [-53, 12.5],
  [-61, 5],
  [-70, -2],
  // arc back up to cp2, dock west along z=12.5
  [-79, 2.5],
  [-86, 12.5],
  [-92.5, 12.5],
  // exit cp2, arc down to cp3, straight east-west dock into the ring
  [-99.5, 12.5],
  [-105, 10.5],
  [-113, 3],
  [-121, -3.5],
  [-127, -4],
  [-134, -4],
  // exit ring, arc up to cp4, dock along z=14
  [-141, -4],
  [-147, -2.5],
  [-156, 5],
  [-164, 13.6],
  [-166.5, 14],
  [-172, 14],
  // exit cp4, final arc down to cp5, straight dock
  [-179, 14],
  [-184, 11.5],
  [-192, 4],
  [-198, -1.8],
  [-206, -2],
]

/** integration campus: two ALIGNED rows around the cp4 hub (a compound, not
 *  a scatter). Row A = Google Workspace (5), row B = partners (4). */
export const FORK_POINTS: [number, number][] = (() => {
  const { x, z } = NODES.cp4
  const rowA: [number, number][] = [0, 1, 2, 3, 4].map((i) => [
    x - 13 + i * 6.5,
    z - 9,
  ])
  const rowB: [number, number][] = [0, 1, 2, 3].map((i) => [
    x - 9.75 + i * 6.5,
    z + 9,
  ])
  return [...rowA, ...rowB]
})()

export interface CamKey {
  target: [number, number, number]
  zoom: number
  az: number
}

const D = (deg: number) => (deg * Math.PI) / 180

// Zooms are ~30% wider than v2 so assets breathe and the beam has road to run.
// Targets sit screen-left of each asset so the model reads right-of-center
// (cards live on the left).
export const CAM_KEYS: Record<SectionId, CamKey> = {
  hero: { target: [3, 0, 2], zoom: 22, az: D(0) },
  stakes: { target: [-16, 0, 6], zoom: 19, az: D(6) },
  cp1: { target: [-49, 0, 23], zoom: 26, az: D(14) },
  cp2: { target: [-101, 0, 21], zoom: 26, az: D(-12) },
  cp3: { target: [-139, 0, 1], zoom: 27, az: D(12) },
  cp4: { target: [-177, 0, 19], zoom: 23, az: D(-14) },
  cp5: { target: [-211, 0, 3], zoom: 26, az: D(8) },
  caps: { target: [-206, 0, 3], zoom: 18, az: D(0) },
  outro: { target: [-100, 0, 6], zoom: 7.5, az: D(4) },
  about: { target: [-100, 0, 6], zoom: 7.5, az: D(4) },
}
