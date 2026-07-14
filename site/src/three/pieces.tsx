// Low-poly world pieces: primitives + our Blender hospital GLB.
// (Kenney kit assets join in Phase D via KitModel.)
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { journeyAt, scrollState } from '../lib/store'
import { FORK_POINTS, NODES } from './map'
import { KitModel, LogoBillboard, Road, TextBadge } from './kit'

// hover-tooltip copy: what each component is + how the server uses it
const TIPS: Record<string, string> = {
  mcp: 'MCP. The protocol that lets the model discover and call every tool through one standard interface.',
  claude:
    'Claude Sonnet 4.6. The model that reasons over the retrieved evidence. The same model runs on both sides of the study.',
  vectordb:
    'ChromaDB. The vector database. It stores all 55,500 records as embeddings and returns the closest matches to a query.',
  rag: 'RAG pipeline. Retrieves the top matching records and hands the model only what it can cite.',
  gmail: 'Gmail. Reads and drafts email. A person always sends.',
  drive: 'Google Drive. Reads authorized documents and uploads generated files.',
  docs: 'Google Docs. Creates and edits documents from a query result.',
  sheets: 'Google Sheets. Pulls data and writes back updated figures.',
  calendar: 'Google Calendar. Creates events and holds. A person confirms.',
  notion: 'Notion. Builds dashboards and writes version reports.',
  slack: 'Slack. Posts updates to a channel. On the roadmap.',
  openai: 'OpenAI. An alternate model the architecture can route to. On the roadmap.',
}

/* ---------- shared materials ---------- */
const WHITE = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.82 })
const PALE = new THREE.MeshStandardMaterial({ color: '#f4f0fb', roughness: 0.9 })
const STEEL = new THREE.MeshStandardMaterial({ color: '#e4ddf1', roughness: 0.82 })
const FIG = new THREE.MeshStandardMaterial({ color: '#e9f0f7', roughness: 0.9 })
// retired cobalt: the 3D world speaks ONE light — warm gold — for homogeneity
const COBALT_GLOW = () =>
  new THREE.MeshStandardMaterial({
    color: '#ffd98a',
    emissive: '#f0a828',
    emissiveIntensity: 1.9,
    roughness: 0.4,
  })
const GOLD_GLOW = () =>
  new THREE.MeshStandardMaterial({
    color: '#f0b243',
    emissive: '#e8a020',
    emissiveIntensity: 2.0,
    roughness: 0.4,
  })

/* ---------- soft shadow blob ---------- */
let blobTex: THREE.CanvasTexture | null = null
function getBlobTexture() {
  if (blobTex) return blobTex
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128)
  grad.addColorStop(0, 'rgba(30, 55, 88, 0.09)')
  grad.addColorStop(0.55, 'rgba(30, 55, 88, 0.04)')
  grad.addColorStop(1, 'rgba(30, 55, 88, 0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  blobTex = new THREE.CanvasTexture(c)
  return blobTex
}

export function ShadowBlob({ x, z, r = 12 }: { x: number; z: number; r?: number }) {
  const tex = useMemo(getBlobTexture, [])
  return (
    <mesh position={[x, 0.012, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[r * 2, r * 2]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  )
}

/* ---------- buildings ---------- */
export function Building({
  x,
  z,
  w = 3,
  h = 6,
  d = 3,
  tiers = 2,
  rotY = 0,
}: {
  x: number
  z: number
  w?: number
  h?: number
  d?: number
  tiers?: number
  rotY?: number
}) {
  const boxes = useMemo(() => {
    const out: { y: number; w: number; h: number; d: number }[] = []
    let y = 0
    let ww = w
    let dd = d
    const th = h / tiers
    for (let i = 0; i < tiers; i++) {
      out.push({ y: y + th / 2, w: ww, h: th, d: dd })
      y += th
      ww *= 0.8
      dd *= 0.8
    }
    return out
  }, [w, h, d, tiers])
  return (
    <group position={[x, 0, z]} rotation={[0, rotY, 0]}>
      {boxes.map((b, i) => (
        <mesh key={i} position={[0, b.y, 0]} material={WHITE}>
          <boxGeometry args={[b.w, b.h, b.d]} />
        </mesh>
      ))}
      <mesh position={[w * 0.14, h + 0.22, -d * 0.1]} material={STEEL}>
        <boxGeometry args={[w * 0.3, 0.44, d * 0.3]} />
      </mesh>
    </group>
  )
}

export function ContainerYard({
  x,
  z,
  rows = 3,
  cols = 3,
}: {
  x: number
  z: number
  rows?: number
  cols?: number
}) {
  const items = useMemo(() => {
    const out: [number, number, number][] = []
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) out.push([c * 2.0, 0.7, r * 1.4])
    return out
  }, [rows, cols])
  return (
    <group position={[x, 0, z]}>
      {items.map((p, i) => (
        <mesh key={i} position={p} material={i % 4 === 0 ? STEEL : PALE}>
          <boxGeometry args={[1.7, 1.4, 1.1]} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- ambient light-motes ---------- */
export function Motes({ count = 90 }: { count?: number }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = -228 + Math.random() * 260
      pos[i * 3 + 1] = 1 + Math.random() * 6.5
      pos[i * 3 + 2] = -22 + Math.random() * 52
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [count])
  const base = useMemo(() => {
    const arr = geo.getAttribute('position').array as Float32Array
    return Float32Array.from(arr)
  }, [geo])
  const mat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#fff4da',
        size: 2.6,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.4,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )
  const pts = useRef<THREE.Points>(null)
  useFrame((s) => {
    if (scrollState.reduced || !pts.current) return
    const t = s.clock.elapsedTime
    const attr = pts.current.geometry.getAttribute(
      'position',
    ) as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    for (let i = 0; i < arr.length / 3; i++) {
      arr[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.35 + i * 1.7) * 0.6
    }
    attr.needsUpdate = true
  })
  return <points ref={pts} geometry={geo} material={mat} />
}

/* ---------- little people ---------- */
export function People({ spots }: { spots: [number, number][] }) {
  const refs = useRef<(THREE.Mesh | null)[]>([])
  useFrame((s) => {
    if (scrollState.reduced) return
    const t = s.clock.elapsedTime
    refs.current.forEach((m, i) => {
      if (m) m.position.y = 0.46 + Math.sin(t * 1.4 + i * 2.1) * 0.035
    })
  })
  return (
    <group>
      {spots.map(([px, pz], i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          position={[px, 0.46, pz]}
          material={FIG}
        >
          <capsuleGeometry args={[0.16, 0.4, 4, 10]} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- cp1: Meridian Health (Blender hospital GLB) ---------- */
const HOSPITAL_URL = `${import.meta.env.BASE_URL}models/hospital.glb`

function HospitalModel() {
  const { scene } = useGLTF(HOSPITAL_URL)
  return (
    <primitive object={scene} scale={0.85} rotation={[0, Math.PI * 0.92, 0]} />
  )
}
useGLTF.preload(HOSPITAL_URL)

export function MeridianCampus() {
  const { x, z } = NODES.cp1
  return (
    <group position={[x, 0, z]}>
      <Suspense fallback={null}>
        <HospitalModel />
        {/* campus street with an ambulance pulling in + parked cars */}
        <Road x1={-16} z1={-9.5} x2={14} z2={-9.5} w={3} />
        <Road x1={9.5} z1={-9.5} x2={9.5} z2={8} w={2.4} />
        <KitModel file="car-ambulance" x={3.5} z={-9.5} scale={0.8} rotY={Math.PI} />
        <KitModel file="car-sedan" x={-7} z={-10.4} scale={0.72} rotY={0.06} />
        <KitModel file="car-suv" x={-11.5} z={-10.4} scale={0.72} rotY={-0.05} />
        {/* aligned clinic wing row, one clean street-facing line */}
        <KitModel file="c-building-b" x={-12} z={7} scale={2.3} rotY={Math.PI} />
        <KitModel file="c-building-d" x={-6} z={7.6} scale={2.3} rotY={Math.PI} />
        <KitModel file="ind-building-e" x={13} z={2} scale={2.3} rotY={-Math.PI / 2} />
      </Suspense>
    </group>
  )
}

/* ---------- Claude glyph waypoint (cp1 → cp2, no building) ---------- */
export function ClaudeGlyph() {
  const { x, z } = NODES.claude
  const gem = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const mat = useMemo(GOLD_GLOW, [])
  const ringMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffca55',
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )
  useFrame((s) => {
    const t = s.clock.elapsedTime
    // flare as the beam passes through the waypoint
    const dh = Math.hypot(scrollState.head.x - x, scrollState.head.z - z)
    const near = Math.max(0, 1 - dh / 10)
    mat.emissiveIntensity = 1.2 + near * 2.2
    if (gem.current && !scrollState.reduced) {
      gem.current.rotation.y = t * 0.8
      gem.current.position.y = 2.6 + Math.sin(t * 1.8) * 0.12
    }
    if (ring.current) {
      const pulse = 1 + 0.15 * Math.sin(t * 2.2)
      ring.current.scale.setScalar(pulse + near * 0.6)
      ringMat.opacity = 0.2 + near * 0.4
    }
  })
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1.1, 0]} material={STEEL}>
        <cylinderGeometry args={[0.14, 0.22, 2.2, 10]} />
      </mesh>
      <mesh ref={gem} position={[0, 2.6, 0]} material={mat}>
        <octahedronGeometry args={[0.55, 0]} />
      </mesh>
      <mesh
        ref={ring}
        position={[0, 0.08, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={ringMat}
      >
        <ringGeometry args={[1.6, 1.85, 40]} />
      </mesh>
    </group>
  )
}

/* ---------- cp2: the Gyan server ---------- */
export function AnandaGyanServer() {
  const { x, z } = NODES.cp2
  const core = useRef<THREE.Mesh>(null)
  const gem = useRef<THREE.Mesh>(null)
  const coreMat = useMemo(COBALT_GLOW, [])
  useFrame((s) => {
    const t = s.clock.elapsedTime
    const j = journeyAt(scrollState.p)
    const active = j.active === 1
    if (core.current && !scrollState.reduced) {
      core.current.scale.setScalar(1 + Math.sin(t * 2.4) * 0.09)
    }
    coreMat.emissiveIntensity = THREE.MathUtils.lerp(
      coreMat.emissiveIntensity,
      active ? 2.8 : 1.1,
      0.06,
    )
    if (gem.current && !scrollState.reduced) {
      gem.current.rotation.y = t * 0.7
      gem.current.position.y = 8.9 + Math.sin(t * 1.6) * 0.07
    }
  })
  return (
    <group position={[x, 0, z]}>
      {/* central brain tower */}
      <mesh position={[-1.55, 3.6, 0]} material={WHITE}>
        <boxGeometry args={[2.1, 7.2, 2.6]} />
      </mesh>
      <mesh position={[1.55, 3.6, 0]} material={WHITE}>
        <boxGeometry args={[2.1, 7.2, 2.6]} />
      </mesh>
      <mesh position={[0, 7.5, 0]} material={WHITE}>
        <boxGeometry args={[5.2, 0.7, 2.6]} />
      </mesh>
      <mesh ref={core} position={[0, 3.4, 0]} material={coreMat}>
        <boxGeometry args={[1.1, 1.1, 1.1]} />
      </mesh>
      <mesh ref={gem} position={[0, 8.9, 0]} material={coreMat}>
        <octahedronGeometry args={[0.6, 0]} />
      </mesh>

      {/* the compound: labeled component stations on a factory campus */}
      <Suspense fallback={null}>
        {/* perimeter service road */}
        <Road x1={-15} z1={-8.5} x2={15} z2={-8.5} w={2.6} />
        <KitModel file="car-delivery" x={6} z={-8.5} scale={0.75} rotY={Math.PI} />

        {/* MCP gateway station — a real gatehouse, not a wall segment */}
        <KitModel file="i-building-g" x={-9.5} z={-2} scale={2.4} rotY={Math.PI / 2} />
        <LogoBillboard logo="mcp" x={-9.5} z={-2} y={4.6} size={2.1} tip={TIPS.mcp} />

        {/* Claude / model station */}
        <KitModel file="f-machine-fortified" x={9.5} z={-2.5} scale={2.4} />
        <LogoBillboard logo="claude" x={9.5} z={-2.5} y={4.9} size={2.1} tip={TIPS.claude} />

        {/* RAG pipeline: glass pipes feeding the core, with its own icon */}
        <KitModel file="f-pipe-glass-large-long" x={-5} z={3.5} scale={1.9} rotY={0.35} />
        <KitModel file="f-pipe-large-bend" x={5.2} z={3.8} scale={1.9} rotY={-1.2} />
        <LogoBillboard logo="rag" x={-4.5} z={4.2} y={3.4} size={2.0} tip={TIPS.rag} />
        <TextBadge text="RAG PIPELINE" x={-4.5} z={4.2} y={1.9} />

        {/* vector database: a low DB stack (no view-blocking tower) + icon */}
        <mesh position={[7.5, 0.6, 7.5]} material={STEEL}>
          <cylinderGeometry args={[1.5, 1.6, 1.2, 24]} />
        </mesh>
        <mesh position={[7.5, 1.75, 7.5]} material={PALE}>
          <cylinderGeometry args={[1.5, 1.5, 0.9, 24]} />
        </mesh>
        <LogoBillboard logo="vectordb" x={7.5} z={7.5} y={4.4} size={2.0} tip={TIPS.vectordb} />
        <TextBadge text="VECTOR DB · 55,500" x={7.5} z={7.5} y={2.9} size={3.6} />

        {/* OAuth gatehouse */}
        <KitModel file="f-structure-window-wide" x={-11} z={7} scale={2.0} rotY={Math.PI / 2} />
        <TextBadge text="OAUTH 2.0" x={-11} z={7} y={7.2} size={2.6} />
      </Suspense>

      {/* server racks flanking the tower */}
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 0, side * 5.2]}>
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh
              key={i}
              position={[-4.5 + i * 1.8, 0.95, 0]}
              material={i % 3 === 0 ? STEEL : PALE}
            >
              <boxGeometry args={[1.25, 1.9, 0.85]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

/* ---------- cp3: citation ring (six towers sync while parked) ---------- */
export function ProtocolRing() {
  const { x, z } = NODES.cp3
  const mats = useMemo(() => Array.from({ length: 6 }, COBALT_GLOW), [])
  const centerMat = useMemo(GOLD_GLOW, [])
  const sheet = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    const t = s.clock.elapsedTime
    const j = journeyAt(scrollState.p)
    const parked = j.active === 2 && j.travel < 0.05
    mats.forEach((m, i) => {
      // rotating sync pulse while the beam is parked in the ring
      const wave = parked
        ? 0.5 + 0.5 * Math.sin(t * 2.4 - (i / 6) * Math.PI * 2)
        : 0
      m.emissiveIntensity = THREE.MathUtils.lerp(
        m.emissiveIntensity,
        0.2 + wave * 2.6,
        0.12,
      )
    })
    centerMat.emissiveIntensity = THREE.MathUtils.lerp(
      centerMat.emissiveIntensity,
      parked ? 2.6 + Math.sin(t * 2.4) * 0.8 : 0.8,
      0.08,
    )
    if (sheet.current && !scrollState.reduced) {
      sheet.current.position.y = 3.2 + Math.sin(t * 1.3) * 0.14
      sheet.current.rotation.y = t * 0.35
    }
  })
  const RING_BUILDINGS = [
    'ind-building-a',
    'ind-building-e',
    'ind-building-i',
    'ind-building-m',
    'ind-building-q',
    'ind-building-t',
  ]
  return (
    <group position={[x, 0, z]}>
      <Suspense fallback={null}>
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * Math.PI * 2
          const px = Math.cos(a) * 9
          const pz = Math.sin(a) * 9
          return (
            <group key={i}>
              <KitModel
                file={RING_BUILDINGS[i]}
                x={px}
                z={pz}
                scale={2.3}
                rotY={-a + Math.PI / 2}
              />
              {/* floating sync marker above each building */}
              <mesh position={[px, 4.4, pz]} material={mats[i]}>
                <octahedronGeometry args={[0.45, 0]} />
              </mesh>
            </group>
          )
        })}
      </Suspense>
      <mesh position={[0, 0.5, 0]} material={STEEL}>
        <cylinderGeometry args={[1.5, 1.7, 1, 24]} />
      </mesh>
      <mesh ref={sheet} position={[0, 3.2, 0]} material={centerMat}>
        <boxGeometry args={[1.5, 2.1, 0.08]} />
      </mesh>
    </group>
  )
}

/* ---------- cp4: integrations campus (structured compound, 9 partners) ---------- */
const KIOSKS: { file: string; logo: string }[] = [
  // row A — Google Workspace, street-aligned
  { file: 'c-building-a', logo: 'gmail' },
  { file: 'c-building-b', logo: 'drive' },
  { file: 'c-building-c', logo: 'docs' },
  { file: 'c-building-d', logo: 'sheets' },
  { file: 'c-building-e', logo: 'calendar' },
  // row B — partners
  { file: 'c-building-f', logo: 'notion' },
  { file: 'c-building-g', logo: 'slack' },
  { file: 'c-building-h', logo: 'claude' },
  { file: 'ind-building-i', logo: 'openai' },
]

export function ForkField() {
  const { x, z } = NODES.cp4
  const beacon = useRef<THREE.Mesh>(null)
  const ring1 = useRef<THREE.Mesh>(null)
  const ring2 = useRef<THREE.Mesh>(null)
  const beaconMat = useMemo(GOLD_GLOW, [])
  const ringMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffca55',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )
  useFrame((s) => {
    const t = s.clock.elapsedTime
    const j = journeyAt(scrollState.p)
    // "connected to all integrations" pulse while parked at cp4
    const on = j.active === 3 ? 1 : 0
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4)
    beaconMat.emissiveIntensity = THREE.MathUtils.lerp(
      beaconMat.emissiveIntensity,
      on ? 2.4 + pulse * 1.2 : 1.0,
      0.08,
    )
    ringMat.opacity = THREE.MathUtils.lerp(ringMat.opacity, on * 0.4, 0.08)
    if (beacon.current) beacon.current.scale.setScalar(1 + on * pulse * 0.18)
    // expanding concentric rings (connection ripples)
    if (ring1.current) {
      const p1 = (t * 0.35) % 1
      ring1.current.scale.setScalar(1 + p1 * 2.2)
      ;(ring1.current.material as THREE.Material).opacity = on * (1 - p1) * 0.35
    }
    if (ring2.current) {
      const p2 = (t * 0.35 + 0.5) % 1
      ring2.current.scale.setScalar(1 + p2 * 2.2)
      ;(ring2.current.material as THREE.Material).opacity = on * (1 - p2) * 0.35
    }
  })
  return (
    <group>
      {/* hub tower + pulsing connection beacon at the campus center */}
      <group position={[x, 0, z]}>
        <Building x={0} z={0} w={2.6} h={5.2} d={2.6} tiers={2} />
        <mesh ref={beacon} position={[0, 5.9, 0]} material={beaconMat}>
          <octahedronGeometry args={[0.5, 0]} />
        </mesh>
        <mesh
          ref={ring1}
          position={[0, 0.08, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={ringMat.clone()}
        >
          <ringGeometry args={[6, 6.5, 60]} />
        </mesh>
        <mesh
          ref={ring2}
          position={[0, 0.08, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={ringMat.clone()}
        >
          <ringGeometry args={[6, 6.5, 60]} />
        </mesh>
      </group>
      <Suspense fallback={null}>
        {/* two campus avenues framing the hub, rows face the street */}
        <Road x1={x - 16} z1={z - 4.8} x2={x + 16} z2={z - 4.8} w={2.6} />
        <Road x1={x - 16} z1={z + 4.8} x2={x + 16} z2={z + 4.8} w={2.6} />
        <KitModel file="car-taxi" x={x - 7} z={z - 4.8} scale={0.72} />
        <KitModel file="car-van" x={x + 8.5} z={z + 4.8} scale={0.72} rotY={Math.PI} />
        {FORK_POINTS.map(([kx, kz], i) => (
          <group key={i}>
            <KitModel
              file={KIOSKS[i].file}
              x={kx}
              z={kz}
              scale={2.4}
              rotY={kz < z ? 0 : Math.PI}
            />
            <LogoBillboard
              logo={KIOSKS[i].logo}
              x={kx}
              z={kz}
              y={4.6}
              size={2.1}
              tip={TIPS[KIOSKS[i].logo]}
            />
          </group>
        ))}
      </Suspense>
    </group>
  )
}

/* ---------- cp5: response with provenance (handoff) ---------- */
export function HandoffPedestal() {
  const { x, z } = NODES.cp5
  const doc = useRef<THREE.Mesh>(null)
  const docMat = useMemo(GOLD_GLOW, [])
  const haloMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffd27a',
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  )
  useFrame((s) => {
    const t = s.clock.elapsedTime
    const j = journeyAt(scrollState.p)
    const parked = j.active === 4
    docMat.emissiveIntensity = THREE.MathUtils.lerp(
      docMat.emissiveIntensity,
      parked ? 2.8 + Math.sin(t * 2.2) * 0.7 : 0.7,
      0.08,
    )
    haloMat.opacity = THREE.MathUtils.lerp(
      haloMat.opacity,
      parked ? 0.28 + 0.12 * Math.sin(t * 2.2) : 0,
      0.08,
    )
    if (doc.current && !scrollState.reduced) {
      doc.current.position.y = 3.4 + Math.sin(t * 1.4) * 0.2
      doc.current.rotation.y = t * 0.4
    }
  })
  return (
    <group position={[x, 0, z]}>
      {/* stepped pedestal */}
      <mesh position={[0, 0.4, 0]} material={WHITE}>
        <cylinderGeometry args={[3.4, 3.7, 0.8, 32]} />
      </mesh>
      <mesh position={[0, 1.0, 0]} material={STEEL}>
        <cylinderGeometry args={[2.2, 2.5, 0.5, 28]} />
      </mesh>
      {/* the report */}
      <mesh ref={doc} position={[0, 3.4, 0]} material={docMat}>
        <boxGeometry args={[1.8, 2.5, 0.1]} />
      </mesh>
      <mesh position={[0, 3.4, 0]} material={haloMat}>
        <sphereGeometry args={[3.1, 20, 20]} />
      </mesh>
      {/* receiving official */}
      <mesh position={[4.2, 0.46, 1.5]} material={FIG}>
        <capsuleGeometry args={[0.16, 0.4, 4, 10]} />
      </mesh>
    </group>
  )
}
