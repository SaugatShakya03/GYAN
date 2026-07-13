// Kenney kit asset loaders (CC0) + logo billboards for integration kiosks.
import { useMemo } from 'react'
import * as THREE from 'three'
import { useGLTF, Billboard } from '@react-three/drei'
import { PAL } from '../lib/palette'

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

/** rounded white card with a brand logo, always facing the camera */
export function LogoBillboard({
  logo,
  x,
  z,
  y = 4,
  size = 2.4,
}: {
  logo: string
  x: number
  z: number
  y?: number
  size?: number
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
      <mesh>
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} />
      </mesh>
    </Billboard>
  )
}
