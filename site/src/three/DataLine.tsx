// The GOLD fiber-optic data beam — the through-line of the whole story.
// Four braided strands of light with traveling hot pulses and glitter,
// drawn progressively by scroll. Fork branches glow gold in the agentic
// section. Reads as light moving through fiber, not a painted tube.
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { clamp01, localOf, scrollState, startOf } from '../lib/store'
import { FORK_POINTS, LINE_POINTS, NODES } from './map'

const Y = 0.46

/** subdivide the path and add alternating lateral jogs: the zig-zag */
function zigzag(points: [number, number][], amp = 0.85): THREE.Vector3[] {
  const out: THREE.Vector3[] = []
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i]
    const [bx, bz] = points[i + 1]
    out.push(new THREE.Vector3(ax, Y, az))
    const dx = bx - ax
    const dz = bz - az
    const len = Math.hypot(dx, dz) || 1
    // perpendicular in xz
    const px = -dz / len
    const pz = dx / len
    const sign = i % 2 === 0 ? 1 : -1
    out.push(
      new THREE.Vector3(
        (ax + bx) / 2 + px * amp * sign,
        Y + (i % 3 === 0 ? 0.12 : 0),
        (az + bz) / 2 + pz * amp * sign,
      ),
    )
  }
  const last = points[points.length - 1]
  out.push(new THREE.Vector3(last[0], Y, last[1]))
  return out
}

const STRANDS = [
  { dz: -0.38, dy: 0.0, phase: 0.0 },
  { dz: -0.13, dy: 0.09, phase: 2.1 },
  { dz: 0.13, dy: 0.16, phase: 4.2 },
  { dz: 0.38, dy: 0.06, phase: 1.3 },
]

const VERT = /* glsl */ `
varying float vU;
void main() {
  vU = uv.x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const FRAG = /* glsl */ `
varying float vU;
uniform float uTime;
uniform float uProg;
uniform float uPhase;
void main() {
  if (vU > uProg) discard;
  // hot pulses of light traveling along the fiber
  float band = pow(0.5 + 0.5 * sin(vU * 150.0 - uTime * 3.2 + uPhase), 12.0);
  // glitter: cells along the length that twinkle over time
  float cell = floor(vU * 800.0);
  float tw = fract(sin(cell * 91.7 + floor(uTime * 8.0) * 7.31) * 43758.5453);
  float spark = step(0.975, tw);
  vec3 gold = vec3(1.0, 0.72, 0.24);
  vec3 hot = vec3(1.0, 0.94, 0.75);
  vec3 col = gold * 1.25 + hot * band * 1.9 + hot * spark * 2.6;
  // brighten toward the freshly drawn tip
  col *= 1.0 + smoothstep(uProg - 0.03, uProg, vU) * 0.9;
  gl_FragColor = vec4(col, 1.0);
}
`

function makeStrandMaterial(phase: number) {
  return new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uTime: { value: 0 },
      uProg: { value: 0 },
      uPhase: { value: phase },
    },
  })
}

function buildMain() {
  const center = zigzag(LINE_POINTS)
  const curves = STRANDS.map((s) => {
    const pts = center.map(
      (p, i) =>
        new THREE.Vector3(
          p.x + (i % 2 === 0 ? s.dz * 0.3 : -s.dz * 0.2),
          p.y + s.dy,
          p.z + s.dz,
        ),
    )
    return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1)
  })
  const geos = curves.map((c) => new THREE.TubeGeometry(c, 900, 0.085, 7, false))
  const mats = STRANDS.map((s) => makeStrandMaterial(s.phase))
  return { curve: curves[1], geos, mats }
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
    return new THREE.TubeGeometry(c, 60, 0.09, 7, false)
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
  const { curve, geos, mats } = useMemo(buildMain, [])
  const forks = useMemo(buildForks, [])
  const forkMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#f0b243',
        emissive: '#e8a020',
        emissiveIntensity: 1.7,
        roughness: 0.45,
      }),
    [],
  )
  const head = useRef<THREE.Mesh>(null)
  const headMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffe9b0',
        emissive: '#ffb63a',
        emissiveIntensity: 3.4,
        roughness: 0.3,
      }),
    [],
  )

  useFrame((s) => {
    const t = lineT(scrollState.p)
    const time = s.clock.elapsedTime
    mats.forEach((m, i) => {
      m.uniforms.uTime.value = time
      m.uniforms.uProg.value = clamp01(t * 1.02 - i * 0.01)
    })

    const ct = Math.min(0.9995, Math.max(0.0005, t))
    const pos = curve.getPointAt(ct)
    scrollState.head.x = pos.x
    scrollState.head.z = pos.z
    scrollState.lineT = t
    if (head.current) {
      head.current.position.copy(pos)
      const running = t > 0.004 && t < 0.997
      const pulse = scrollState.reduced ? 1 : 1 + Math.sin(time * 4.2) * 0.16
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
        <mesh key={`s${i}`} geometry={g} material={mats[i]} />
      ))}
      {forks.map((g, i) => (
        <mesh key={`f${i}`} geometry={g} material={forkMat} />
      ))}
      <mesh ref={head} material={headMat}>
        <sphereGeometry args={[0.5, 16, 16]} />
      </mesh>
    </group>
  )
}
