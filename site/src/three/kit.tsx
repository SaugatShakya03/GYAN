// Kenney kit asset loaders (CC0) + logo billboards for integration kiosks.
import { useMemo } from 'react'
import * as THREE from 'three'
import { useGLTF, Billboard } from '@react-three/drei'
import { PAL } from '../lib/palette'
import { scrollState } from '../lib/store'
import { showTip, hideTip } from '../lib/ui'

const BASE = import.meta.env.BASE_URL

// one shared monochrome material — bright near-white, geometry does the detail
const KIT_WHITE = new THREE.MeshStandardMaterial({
  color: PAL.kit,
  roughness: 0.9,
})

export function KitModel({
  file,
  x,
  z,
  scale = 3,
  rotY = 0,
}: {
  file: string
  x: number
  z: number
  scale?: number
  rotY?: number
}) {
  const { scene } = useGLTF(`${BASE}models/kit/${file}.glb`)
  const inst = useMemo(() => {
    const c = scene.clone(true)
    c.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        ;(o as THREE.Mesh).material = KIT_WHITE
      }
    })
    return c
  }, [scene])
  return (
    <primitive
      object={inst}
      position={[x, 0, z]}
      scale={scale}
      rotation={[0, rotY, 0]}
    />
  )
}

const PRELOAD = [
  'c-building-a',
  'c-building-b',
  'c-building-c',
  'c-building-d',
  'c-building-e',
  'c-building-f',
  'c-building-skyscraper-a',
  'c-building-skyscraper-b',
  'c-building-skyscraper-c',
  'c-building-skyscraper-d',
  'c-building-skyscraper-e',
  'c-low-detail-building-a',
  'c-low-detail-building-b',
  'c-low-detail-building-wide-a',
]
PRELOAD.forEach((f) => useGLTF.preload(`${BASE}models/kit/${f}.glb`))

/** procedural street: pale asphalt strip with lane dashes (palette-matched) */
export function Road({
  x1,
  z1,
  x2,
  z2,
  w = 2.8,
}: {
  x1: number
  z1: number
  x2: number
  z2: number
  w?: number
}) {
  const len = Math.hypot(x2 - x1, z2 - z1)
  const ang = Math.atan2(z2 - z1, x2 - x1)
  const dashes = Math.max(0, Math.floor(len / 3.2))
  return (
    <group
      position={[(x1 + x2) / 2, 0.015, (z1 + z2) / 2]}
      rotation={[0, -ang, 0]}
    >
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[len, w]} />
        <meshStandardMaterial color="#dcd8e7" roughness={1} />
      </mesh>
      {Array.from({ length: dashes }).map((_, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[-len / 2 + 1.8 + i * 3.2, 0.004, 0]}
        >
          <planeGeometry args={[1.1, 0.15]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  )
}

/** small rounded pill with mono text, camera-facing (for technical labels) */
export function TextBadge({
  text,
  x,
  z,
  y = 3,
  size = 3.2,
}: {
  text: string
  x: number
  z: number
  y?: number
  size?: number
}) {
  // auto-fit: size the canvas to the text so nothing clips
  const { tex, aspect } = useMemo(() => {
    const canvas = document.createElement('canvas')
    const g = canvas.getContext('2d')!
    const font = '600 34px "JetBrains Mono", monospace'
    g.font = font
    const w = Math.ceil(g.measureText(text).width) + 56
    const h = 96
    canvas.width = w
    canvas.height = h
    g.fillStyle = '#ffffff'
    g.beginPath()
    g.roundRect(3, 3, w - 6, h - 6, 44)
    g.fill()
    g.strokeStyle = 'rgba(22, 19, 31, 0.1)'
    g.lineWidth = 3
    g.stroke()
    g.fillStyle = '#16131f'
    g.font = font
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(text, w / 2, h / 2 + 1)
    const t = new THREE.CanvasTexture(canvas)
    t.colorSpace = THREE.SRGBColorSpace
    return { tex: t, aspect: w / h }
  }, [text])
  return (
    <Billboard position={[x, y, z]}>
      <mesh>
        <planeGeometry args={[size * 0.32 * aspect, size * 0.32]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} />
      </mesh>
    </Billboard>
  )
}

/** rounded white card with a brand logo, always facing the camera.
 *  Hovering shows a tooltip (`tip`) describing what it is + how the server uses it. */
export function LogoBillboard({
  logo,
  x,
  z,
  y = 4,
  size = 2.4,
  tip,
}: {
  logo: string
  x: number
  z: number
  y?: number
  size?: number
  tip?: string
}) {
  const tex = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 160
    const t = new THREE.CanvasTexture(canvas)
    t.colorSpace = THREE.SRGBColorSpace
    const g = canvas.getContext('2d')!
    // white rounded card backdrop
    const r = 34
    g.fillStyle = '#ffffff'
    g.beginPath()
    g.roundRect(4, 4, 152, 152, r)
    g.fill()
    g.strokeStyle = 'rgba(5, 4, 25, 0.08)'
    g.lineWidth = 3
    g.stroke()
    t.needsUpdate = true
    const img = new Image()
    img.onload = () => {
      g.drawImage(img, 34, 34, 92, 92)
      t.needsUpdate = true
    }
    img.src = `${BASE}logos/${logo}.svg`
    return t
  }, [logo])
  return (
    <Billboard position={[x, y, z]}>
      <mesh
        onPointerOver={
          tip && !scrollState.coarse
            ? (e) => {
                e.stopPropagation()
                document.body.style.cursor = 'help'
                showTip(tip)
              }
            : undefined
        }
        onPointerOut={
          tip && !scrollState.coarse
            ? () => {
                document.body.style.cursor = ''
                hideTip()
              }
            : undefined
        }
      >
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} />
      </mesh>
    </Billboard>
  )
}
