// The GOLD beam system — luminous core + halo strands, a breathing tip with
// orbiting sparkles, and port glows that wake when the beam docks.
// Tip position is driven by the journey phase engine: PARKED at a checkpoint
// while its card is up (pulsing, never static), traveling only between.
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { clamp01, journey, journeyAt, scrollState } from '../lib/store'
import { FORK_POINTS, LINE_POINTS, NODES, PORTS } from './map'

const Y = 0.5

/* ---------------- path build ---------------- */
function buildCurve(offset = 0, yOff = 0) {
  const pts = LINE_POINTS.map(
    ([x, z]) => new THREE.Vector3(x, Y + yOff, z + offset),
  )
  return new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5)
}

/* ---------------- strand shader ---------------- */
const VERT = /* glsl */ `
varying float vU;
void main() {
  vU = uv.x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`
const CORE_FRAG = /* glsl */ `
varying float vU;
uniform float uTime; uniform float uProg; uniform float uHot;
void main() {
  if (vU > uProg) discard;
  float band = pow(0.5 + 0.5 * sin(vU * 220.0 - uTime * 3.4), 8.0);
  float cell = floor(vU * 1000.0);
  float tw = fract(sin(cell * 91.7 + floor(uTime * 9.0) * 7.31) * 43758.5453);
  float spark = step(0.972, tw);
  vec3 core = vec3(1.35, 1.22, 0.95);           // white-hot
  vec3 gold = vec3(1.2, 0.85, 0.32);
  vec3 col = mix(gold, core, 0.55 + band * 0.45) * (1.35 + uHot * 0.5);
  col += vec3(1.3, 1.15, 0.8) * spark * 2.2;
  col *= 1.0 + smoothstep(uProg - 0.025, uProg, vU) * 1.1; // hot near the tip
  gl_FragColor = vec4(col, 1.0);
}
`
const HALO_FRAG = /* glsl */ `
varying float vU;
uniform float uTime; uniform float uProg;
void main() {
  if (vU > uProg) discard;
  float flow = 0.6 + 0.4 * sin(vU * 90.0 - uTime * 2.6);
  vec3 gold = vec3(1.0, 0.74, 0.3);
  float a = 0.16 * flow * (1.0 + smoothstep(uProg - 0.04, uProg, vU) * 1.4);
  gl_FragColor = vec4(gold * 1.4, a);
}
`

function strandMat(frag: string, transparent = false) {
  return new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: frag,
    transparent,
    depthWrite: !transparent,
    blending: transparent ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uProg: { value: 0 },
      uHot: { value: 0 },
    },
  })
}

/* ---------------- tip sparkles ---------------- */
const SPARK_N = 42
function TipSparkles({ tip }: { tip: React.RefObject<THREE.Vector3> }) {
  const pts = useRef<THREE.Points>(null)
  const seeds = useMemo(
    () =>
      Array.from({ length: SPARK_N }, (_, i) => ({
        r: 0.7 + (i % 7) * 0.32,
        sp: 0.6 + (i % 5) * 0.5,
        ph: i * 2.39996,
        vy: 0.25 + (i % 4) * 0.22,
      })),
    [],
  )
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(SPARK_N * 3), 3),
    )
    return g
  }, [])
  const mat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#ffe9b8',
        size: 3.4,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )
  useFrame((s) => {
    if (!pts.current || !tip.current) return
    const t = s.clock.elapsedTime
    const attr = pts.current.geometry.getAttribute(
      'position',
    ) as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    for (let i = 0; i < SPARK_N; i++) {
      const sd = seeds[i]
      const a = sd.ph + t * sd.sp
      const wob = 1 + 0.25 * Math.sin(t * 2.1 + sd.ph)
      arr[i * 3] = tip.current.x + Math.cos(a) * sd.r * wob
      arr[i * 3 + 1] =
        tip.current.y + 0.4 + Math.sin(t * sd.vy + sd.ph) * 0.9
      arr[i * 3 + 2] = tip.current.z + Math.sin(a) * sd.r * wob
    }
    attr.needsUpdate = true
    mat.opacity = 0.55 + 0.4 * Math.sin(t * 3.1)
  })
  return <points ref={pts} geometry={geo} material={mat} />
}

/* ---------------- port glows ---------------- */
function PortGlows() {
  const mats = useMemo(
    () =>
      PORTS.map(
        () =>
          new THREE.MeshBasicMaterial({
            color: '#ffca55',
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
      ),
    [],
  )
  useFrame((s) => {
    const t = s.clock.elapsedTime
    const j = journeyAt(scrollState.p)
    mats.forEach((m, i) => {
      const near = clamp01(
        1 - Math.abs(j.tipU - journey.portU[i]) / 0.02,
      )
      const pulse = 0.55 + 0.45 * Math.sin(t * 2.6 + i)
      m.opacity = THREE.MathUtils.lerp(m.opacity, near * 0.5 * pulse, 0.1)
    })
  })
  return (
    <group>
      {PORTS.map(([x, z], i) => (
        <group key={i} position={[x, 0.06, z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} material={mats[i]}>
            <circleGeometry args={[3.4, 40]} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} material={mats[i]}>
            <ringGeometry args={[4.2, 4.55, 48]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ---------------- main ---------------- */
export default function DataLine() {
  const { centerCurve, geos, mats } = useMemo(() => {
    const center = buildCurve(0, 0.06)
    const strands = [
      { curve: center, r: 0.15, mat: strandMat(CORE_FRAG) },
      { curve: buildCurve(-0.32, 0), r: 0.075, mat: strandMat(CORE_FRAG) },
      { curve: buildCurve(0.32, 0.12), r: 0.075, mat: strandMat(CORE_FRAG) },
      // volumetric halo around the core
      { curve: center, r: 0.55, mat: strandMat(HALO_FRAG, true) },
    ]
    // register port params on the center curve
    const SAMPLES = 2000
    const portU = PORTS.map(([px, pz]) => {
      let best = 0
      let bd = Infinity
      for (let k = 0; k <= SAMPLES; k++) {
        const u = k / SAMPLES
        const pt = center.getPointAt(u)
        const d = (pt.x - px) ** 2 + (pt.z - pz) ** 2
        if (d < bd) {
          bd = d
          best = u
        }
      }
      return best
    })
    journey.portU = portU
    journey.ready = true
    return {
      centerCurve: center,
      geos: strands.map(
        (s) => new THREE.TubeGeometry(s.curve, 1100, s.r, 8, false),
      ),
      mats: strands.map((s) => s.mat),
    }
  }, [])

  const forks = useMemo(() => {
    const { x, z } = NODES.cp4
    return FORK_POINTS.map(([fx, fz]) => {
      const mid = new THREE.Vector3((x + fx) / 2, Y, (z + fz) / 2 + 0.6)
      const c = new THREE.CatmullRomCurve3(
        [new THREE.Vector3(x, Y, z), mid, new THREE.Vector3(fx, Y, fz)],
        false,
        'catmullrom',
        0.4,
      )
      return new THREE.TubeGeometry(c, 48, 0.08, 7, false)
    })
  }, [])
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

  const tipPos = useRef(new THREE.Vector3(4, Y, 2))
  const connect = useRef(0)
  const glowA = useRef<THREE.Mesh>(null)
  const glowB = useRef<THREE.Mesh>(null)
  const glowCore = useRef<THREE.Mesh>(null)
  const coreMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3) }),
    [],
  )
  const haloMatA = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffc85e',
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )
  const haloMatB = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffb63a',
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )

  useFrame((s, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const t = s.clock.elapsedTime
    const j = journeyAt(scrollState.p)
    const u = scrollState.reduced ? 1 : j.tipU

    mats.forEach((m, i) => {
      m.uniforms.uTime.value = t
      m.uniforms.uProg.value = clamp01(u * 1.004 - i * 0.004)
      m.uniforms.uHot.value = 1 - j.travel * 0.5
    })

    const cu = Math.min(0.9995, Math.max(0.0005, u))
    centerCurve.getPointAt(cu, tipPos.current)
    scrollState.head.x = tipPos.current.x
    scrollState.head.z = tipPos.current.z

    // breathing tip: stronger, slower pulse when parked; tight when traveling
    const parked = j.travel < 0.05
    const breathe = parked
      ? 1 + 0.22 * Math.sin(t * 2.4)
      : 1 + 0.08 * Math.sin(t * 6)
    const base = parked ? 1.15 : 0.85
    if (glowCore.current) {
      glowCore.current.position.copy(tipPos.current)
      glowCore.current.scale.setScalar(0.42 * base * breathe)
    }
    if (glowA.current) {
      glowA.current.position.copy(tipPos.current)
      glowA.current.scale.setScalar(1.1 * base * breathe)
    }
    if (glowB.current) {
      glowB.current.position.copy(tipPos.current)
      glowB.current.scale.setScalar(2.2 * base * (parked ? breathe : 1))
      haloMatB.opacity = parked ? 0.14 + 0.08 * Math.sin(t * 2.4) : 0.1
    }

    // fork branches: ALL connect at once when parked at cp4 (time-based,
    // not scroll-staggered) for a smooth simultaneous "connect" moment
    const parkedCp4 = journeyAt(scrollState.p).active === 3
    const target = scrollState.reduced ? 1 : parkedCp4 ? 1 : 0
    connect.current = THREE.MathUtils.damp(connect.current, target, 4.5, dt)
    const c = connect.current
    forks.forEach((fg) => {
      const total = fg.index ? fg.index.count : 0
      fg.setDrawRange(0, Math.floor(total * c))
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
      <mesh ref={glowCore} material={coreMat}>
        <sphereGeometry args={[1, 16, 16]} />
      </mesh>
      <mesh ref={glowA} material={haloMatA}>
        <sphereGeometry args={[1, 16, 16]} />
      </mesh>
      <mesh ref={glowB} material={haloMatB}>
        <sphereGeometry args={[1, 16, 16]} />
      </mesh>
      <TipSparkles tip={tipPos} />
      <PortGlows />
    </group>
  )
}
