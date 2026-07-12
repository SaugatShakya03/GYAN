// Procedural low-poly world pieces. No downloaded models — everything is primitives.
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { localOf, scrollState } from '../lib/store'
import { FORK_POINTS, NODES } from './map'

/* ---------- shared materials ---------- */
const WHITE = new THREE.MeshStandardMaterial({ color: '#fbfdff', roughness: 0.92 })
const PALE = new THREE.MeshStandardMaterial({ color: '#eef4fa', roughness: 0.95 })
const STEEL = new THREE.MeshStandardMaterial({ color: '#dde7f1', roughness: 0.85 })
const FIG = new THREE.MeshStandardMaterial({ color: '#e9f0f7', roughness: 0.9 })
const CORAL = new THREE.MeshStandardMaterial({
  color: '#ff4d3d',
  emissive: '#ff4d3d',
  emissiveIntensity: 1.4,
  roughness: 0.5,
})
const COBALT_GLOW = () =>
  new THREE.MeshStandardMaterial({
    color: '#2f5bff',
    emissive: '#2f5bff',
    emissiveIntensity: 1.8,
    roughness: 0.4,
  })

/* ---------- soft shadow blob (baked radial gradient) ---------- */
let blobTex: THREE.CanvasTexture | null = null
function getBlobTexture() {
  if (blobTex) return blobTex
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128)
  grad.addColorStop(0, 'rgba(30, 55, 88, 0.16)')
  grad.addColorStop(0.55, 'rgba(30, 55, 88, 0.07)')
  grad.addColorStop(1, 'rgba(30, 55, 88, 0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  blobTex = new THREE.CanvasTexture(c)
  return blobTex
}

export function ShadowBlob({
  x,
  z,
  r = 12,
}: {
  x: number
  z: number
  r?: number
}) {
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
      {/* rooftop unit */}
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

/* ---------- windmills (ambient life) ---------- */
export function Windmills({
  x,
  z,
  count = 6,
}: {
  x: number
  z: number
  count?: number
}) {
  const rotors = useRef<(THREE.Group | null)[]>([])
  const spots = useMemo(() => {
    const out: { p: [number, number, number]; s: number; ph: number }[] = []
    for (let i = 0; i < count; i++) {
      out.push({
        p: [x + (i % 3) * 5.2, 0, z + Math.floor(i / 3) * 5.6 + (i % 2) * 1.4],
        s: 0.7 + (i % 3) * 0.28,
        ph: i * 1.7,
      })
    }
    return out
  }, [x, z, count])
  useFrame((s) => {
    if (scrollState.reduced) return
    const t = s.clock.elapsedTime
    rotors.current.forEach((r, i) => {
      if (r) r.rotation.z = t * (0.5 + (i % 3) * 0.22) + spots[i].ph
    })
  })
  return (
    <group>
      {spots.map((sp, i) => (
        <group key={i} position={sp.p}>
          <mesh position={[0, 2.3, 0]} material={WHITE}>
            <cylinderGeometry args={[0.1, 0.22, 4.6, 8]} />
          </mesh>
          <group
            ref={(el) => {
              rotors.current[i] = el
            }}
            position={[0, 4.55, 0.3]}
          >
            <mesh material={STEEL}>
              <sphereGeometry args={[0.18, 8, 8]} />
            </mesh>
            {[0, 1, 2].map((b) => (
              <group key={b} rotation={[0, 0, (b * Math.PI * 2) / 3]}>
                <mesh position={[0, 1.05 * sp.s, 0]} material={WHITE}>
                  <boxGeometry args={[0.14, 2.1 * sp.s, 0.05]} />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      ))}
    </group>
  )
}

/* ---------- little people (ambient life) ---------- */
export function People({
  spots,
}: {
  spots: [number, number][]
}) {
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

/* ---------- Meridian Health campus ---------- */
export function MeridianCampus() {
  const { x, z } = NODES.meridian
  return (
    <group position={[x, 0, z]}>
      {/* main hospital — cross plan */}
      <mesh position={[0, 1.5, 0]} material={WHITE}>
        <boxGeometry args={[9.5, 3, 3.4]} />
      </mesh>
      <mesh position={[0, 1.5, 0]} material={WHITE}>
        <boxGeometry args={[3.4, 3, 9.5]} />
      </mesh>
      <mesh position={[0, 3.9, 0]} material={WHITE}>
        <boxGeometry args={[3.2, 1.9, 3.2]} />
      </mesh>
      {/* beacon */}
      <mesh position={[0, 5.3, 0]} material={CORAL}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
      </mesh>
      {/* wings */}
      <Building x={-6.4} z={5.4} w={2.6} h={4.4} d={2.6} tiers={2} />
      <Building x={6.2} z={-4.6} w={2.4} h={3.6} d={2.4} tiers={1} />
      {/* data-source kiosks around campus (Drive / Gmail / Notion / DB) */}
      {(
        [
          [-7.5, -4.5],
          [-4, 8.5],
          [6.5, 6.5],
          [4.5, -8],
        ] as [number, number][]
      ).map(([kx, kz], i) => (
        <group key={i} position={[kx, 0, kz]}>
          <mesh position={[0, 0.9, 0]} material={PALE}>
            <boxGeometry args={[1.7, 1.8, 1.7]} />
          </mesh>
          <mesh position={[0, 1.95, 0]} material={i === 1 ? CORAL : COB_ROOF}>
            <boxGeometry args={[1.2, 0.28, 1.2]} />
          </mesh>
        </group>
      ))}
      {/* DB cylinder */}
      <group position={[-1.5, 0, -7.8]}>
        <mesh position={[0, 0.6, 0]} material={STEEL}>
          <cylinderGeometry args={[1, 1, 1.2, 18]} />
        </mesh>
        <mesh position={[0, 1.65, 0]} material={STEEL}>
          <cylinderGeometry args={[1, 1, 0.7, 18]} />
        </mesh>
      </group>
    </group>
  )
}
const COB_ROOF = new THREE.MeshStandardMaterial({
  color: '#4a6fe8',
  emissive: '#2f5bff',
  emissiveIntensity: 0.22,
  roughness: 0.6,
})

/* ---------- CDO HQ (the Ask) ---------- */
export function AskHQ() {
  const { x, z } = NODES.ask
  const beacon = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (!beacon.current) return
    const lp = localOf('ask', scrollState.p)
    const pulse = scrollState.reduced
      ? 1
      : 1 + Math.sin(s.clock.elapsedTime * 3) * 0.18
    beacon.current.scale.setScalar(lp > 0.05 && lp < 0.98 ? pulse : 0.9)
  })
  return (
    <group position={[x, 0, z]}>
      <Building x={0} z={0} w={3.6} h={9} d={3.6} tiers={3} />
      <Building x={4.6} z={2.6} w={2.2} h={3.6} d={2.2} tiers={1} />
      <mesh ref={beacon} position={[0, 10, 0]} material={CORAL}>
        <sphereGeometry args={[0.42, 14, 14]} />
      </mesh>
    </group>
  )
}

/* ---------- Ananda Gyan MCP server ---------- */
export function AnandaGyanServer() {
  const { x, z } = NODES.retrieve
  const core = useRef<THREE.Mesh>(null)
  const gem = useRef<THREE.Mesh>(null)
  const coreMat = useMemo(COBALT_GLOW, [])
  useFrame((s) => {
    const t = s.clock.elapsedTime
    const lp = localOf('retrieve', scrollState.p)
    const active = lp > 0.05
    if (core.current && !scrollState.reduced) {
      core.current.scale.setScalar(1 + Math.sin(t * 2.4) * 0.09)
    }
    coreMat.emissiveIntensity = THREE.MathUtils.lerp(
      coreMat.emissiveIntensity,
      active ? 2.6 : 1.1,
      0.06,
    )
    if (gem.current && !scrollState.reduced) {
      gem.current.rotation.y = t * 0.7
      gem.current.position.y = 8.9 + Math.sin(t * 1.6) * 0.18
    }
  })
  return (
    <group position={[x, 0, z]}>
      {/* twin pillars with glowing core between */}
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
      {/* ChromaDB rack rows */}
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

/* ---------- six-step protocol ring ---------- */
export function ProtocolRing() {
  const { x, z } = NODES.prove
  const mats = useMemo(
    () => Array.from({ length: 6 }, COBALT_GLOW),
    [],
  )
  const sheet = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    const lp = localOf('prove', scrollState.p)
    mats.forEach((m, i) => {
      const on = lp * 7.2 > i + 0.6
      m.emissiveIntensity = THREE.MathUtils.lerp(
        m.emissiveIntensity,
        on ? 2.5 : 0.18,
        0.08,
      )
    })
    if (sheet.current && !scrollState.reduced) {
      sheet.current.position.y = 3.2 + Math.sin(s.clock.elapsedTime * 1.3) * 0.14
      sheet.current.rotation.y = s.clock.elapsedTime * 0.35
    }
  })
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2
        const px = Math.cos(a) * 6.4
        const pz = Math.sin(a) * 6.4
        return (
          <group key={i} position={[px, 0, pz]} rotation={[0, -a, 0]}>
            <mesh position={[0, 1.25, 0]} material={WHITE}>
              <boxGeometry args={[1.35, 2.5, 1.35]} />
            </mesh>
            <mesh position={[0, 2.72, 0]} material={mats[i]}>
              <boxGeometry args={[1.0, 0.34, 1.0]} />
            </mesh>
          </group>
        )
      })}
      {/* center pedestal + floating report */}
      <mesh position={[0, 0.5, 0]} material={STEEL}>
        <cylinderGeometry args={[1.5, 1.7, 1, 24]} />
      </mesh>
      <mesh ref={sheet} position={[0, 3.2, 0]} material={WHITE}>
        <boxGeometry args={[1.5, 2.1, 0.08]} />
      </mesh>
    </group>
  )
}

/* ---------- split platforms: baseline vs gyan ---------- */
export function SplitPlatforms() {
  const { x, z } = NODES.split
  const orderMat = useMemo(COBALT_GLOW, [])
  useFrame(() => {
    const lp = localOf('split', scrollState.p)
    orderMat.emissiveIntensity = THREE.MathUtils.lerp(
      orderMat.emissiveIntensity,
      lp > 0.12 ? 2.2 : 0.5,
      0.07,
    )
  })
  const chaos = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        p: [
          -5.2 + Math.sin(i * 12.9) * 2.4,
          0.55 + (i % 2) * 0.25,
          Math.cos(i * 7.3) * 2.2,
        ] as [number, number, number],
        r: [Math.sin(i * 3.1) * 0.5, i * 1.2, Math.cos(i * 2.2) * 0.45] as [
          number,
          number,
          number,
        ],
      })),
    [],
  )
  return (
    <group position={[x, 0, z]}>
      {/* baseline pad — disorder */}
      <mesh position={[-5.2, 0.22, 0]} material={STEEL}>
        <cylinderGeometry args={[4.4, 4.6, 0.44, 36]} />
      </mesh>
      {chaos.map((c, i) => (
        <mesh key={i} position={c.p} rotation={c.r} material={PALE}>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
        </mesh>
      ))}
      {/* gyan pad — order */}
      <mesh position={[5.2, 0.22, 0]} material={WHITE}>
        <cylinderGeometry args={[4.4, 4.6, 0.44, 36]} />
      </mesh>
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh
          key={i}
          position={[5.2 + ((i % 3) - 1) * 1.5, 0.9, (Math.floor(i / 3) - 1) * 1.5]}
          material={orderMat}
        >
          <boxGeometry args={[0.8, 0.8, 0.8]} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- fork field (§8 agentic reach) ---------- */
export function ForkField() {
  const { x, z } = NODES.fork
  return (
    <group>
      {/* hub */}
      <group position={[x, 0, z]}>
        <Building x={0} z={0} w={2.6} h={5.2} d={2.6} tiers={2} />
        <mesh position={[0, 5.9, 0]} material={CORAL}>
          <octahedronGeometry args={[0.5, 0]} />
        </mesh>
      </group>
      {/* service kiosks */}
      {FORK_POINTS.map(([kx, kz], i) => (
        <group key={i} position={[kx, 0, kz]}>
          <mesh position={[0, 1.1, 0]} material={WHITE}>
            <boxGeometry args={[2.0, 2.2, 2.0]} />
          </mesh>
          <mesh
            position={[0, 2.36, 0]}
            material={i % 2 === 0 ? COB_ROOF : CORAL}
          >
            <boxGeometry args={[1.4, 0.3, 1.4]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
