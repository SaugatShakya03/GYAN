// The coral data-line — the through-line of the whole story.
// Three parallel strands drawn progressively by scroll; a glowing head pulse
// leads the way; cobalt fork branches reveal in the agentic section.
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import {
  clamp01,
  localOf,
  scrollState,
  startOf,
} from '../lib/store'
import { FORK_POINTS, LINE_POINTS, NODES } from './map'

const Y = 0.34

function buildMain() {
  const strandOffsets = [-0.55, 0, 0.55]
  const curves = strandOffsets.map((off) => {
    const pts = LINE_POINTS.map(
      ([x, z], i) =>
        new THREE.Vector3(
          x + (i % 2 === 0 ? off * 0.25 : -off * 0.2),
          Y,
          z + off,
        ),
    )
    return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.12)
  })
  const geos = curves.map(
    (c) => new THREE.TubeGeometry(c, 760, 0.14, 8, false),
  )
  return { curve: curves[1], geos }
}

function buildForks() {
  const { x, z } = NODES.fork
  return FORK_POINTS.map(([fx, fz]) => {
    const mid = new THREE.Vector3((x + fx) / 2, Y, (z + fz) / 2 + 0.8)
    const c = new THREE.CatmullRomCurve3(
      [new THREE.Vector3(x, Y, z), mid, new THREE.Vector3(fx, Y, fz)],
      false,
      'catmullrom',
      0.4,
    )
    return new THREE.TubeGeometry(c, 60, 0.11, 7, false)
  })
}

/** overall line progress 0..1 driven by scroll position */
function lineT(p: number): number {
  if (scrollState.reduced) return 1
  if (scrollState.fracs.length === 0) return 0
  const start = startOf('meridian') - 0.015
  const agStart = startOf('agentic')
  const agEnd = startOf('outro')
  const end = agStart + (agEnd - agStart) * 0.3
  if (end <= start) return 0
  return clamp01((p - start) / (end - start))
}

export default function DataLine() {
  const { curve, geos } = useMemo(buildMain, [])
  const forks = useMemo(buildForks, [])
  const head = useRef<THREE.Mesh>(null)
  const headMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ff6a5c',
        emissive: '#ff4d3d',
        emissiveIntensity: 3,
        roughness: 0.35,
      }),
    [],
  )

  useFrame((s) => {
    const t = lineT(scrollState.p)
    geos.forEach((g, i) => {
      const total = g.index ? g.index.count : 0
      const local = clamp01(t * 1.02 - i * 0.012)
      g.setDrawRange(0, Math.floor(total * local))
    })

    const ct = Math.min(0.9995, Math.max(0.0005, t))
    const pos = curve.getPointAt(ct)
    scrollState.head.x = pos.x
    scrollState.head.z = pos.z
    if (head.current) {
      head.current.position.copy(pos)
      const running = t > 0.004 && t < 0.997
      const pulse = scrollState.reduced
        ? 1
        : 1 + Math.sin(s.clock.elapsedTime * 4.2) * 0.16
      head.current.scale.setScalar(running ? pulse : 0.0001)
    }

    const flp = scrollState.reduced
      ? 1
      : clamp01((localOf('agentic', scrollState.p) - 0.08) / 0.5)
    forks.forEach((fg, i) => {
      const total = fg.index ? fg.index.count : 0
      const local = clamp01(flp * (forks.length * 0.55) - i * 0.42)
      fg.setDrawRange(0, Math.floor(total * local))
    })
  })

  return (
    <group>
      {geos.map((g, i) => (
        <mesh key={`s${i}`} geometry={g}>
          <meshStandardMaterial
            color="#ff4d3d"
            emissive="#ff4d3d"
            emissiveIntensity={1.9}
            roughness={0.45}
          />
        </mesh>
      ))}
      {forks.map((g, i) => (
        <mesh key={`f${i}`} geometry={g}>
          <meshStandardMaterial
            color="#2f5bff"
            emissive="#2f5bff"
            emissiveIntensity={1.7}
            roughness={0.45}
          />
        </mesh>
      ))}
      <mesh ref={head} material={headMat}>
        <sphereGeometry args={[0.55, 16, 16]} />
      </mesh>
    </group>
  )
}
