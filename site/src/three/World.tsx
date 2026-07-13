// Assembles the full isometric world on the new 210-unit journey spine.
import { Suspense } from 'react'
import DotFloor from './DotFloor'
import DataLine from './DataLine'
import { KitModel, Road } from './kit'
import { PAL } from '../lib/palette'
import {
  AnandaGyanServer,
  ClaudeGlyph,
  ContainerYard,
  ForkField,
  HandoffPedestal,
  MeridianCampus,
  Motes,
  People,
  ProtocolRing,
  ShadowBlob,
} from './pieces'
import { NODES } from './map'

export default function World() {
  return (
    <group>
      {/* light — bright & airy, WARM neutral bounce (kills the old steely blue) */}
      <hemisphereLight args={['#ffffff', PAL.hemiBottom, 1.05]} />
      <directionalLight position={[60, 90, 30]} intensity={0.55} />
      <ambientLight intensity={0.34} />

      {/* ground — pastel base */}
      <mesh position={[-100, -0.02, 4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[600, 340]} />
        <meshStandardMaterial color={PAL.ground} roughness={1} />
      </mesh>
      <DotFloor />

      {/* the gold beam system */}
      <DataLine />

      {/* cluster shadows */}
      <ShadowBlob x={3} z={3} r={15} />
      <ShadowBlob x={NODES.cp1.x} z={NODES.cp1.z} r={16} />
      <ShadowBlob x={NODES.claude.x} z={NODES.claude.z} r={6} />
      <ShadowBlob x={NODES.cp2.x} z={NODES.cp2.z} r={13} />
      <ShadowBlob x={NODES.cp3.x} z={NODES.cp3.z} r={13} />
      <ShadowBlob x={NODES.cp4.x} z={NODES.cp4.z} r={17} />
      <ShadowBlob x={NODES.cp5.x} z={NODES.cp5.z} r={9} />

      {/* — hero city (origin): Kenney skyline — */}
      <Suspense fallback={null}>
        <KitModel file="c-building-skyscraper-a" x={0} z={0} scale={3.4} />
        <KitModel file="c-building-skyscraper-c" x={5} z={2.4} scale={3} rotY={0.6} />
        <KitModel file="c-building-skyscraper-e" x={-4} z={4.6} scale={2.8} rotY={-0.4} />
        <KitModel file="c-building-b" x={1.6} z={6.6} scale={2.6} />
        <KitModel file="c-building-skyscraper-d" x={-5.4} z={-3.6} scale={2.6} rotY={0.9} />
        <KitModel file="c-building-g" x={12} z={-8} scale={2.6} />
        <KitModel file="c-building-h" x={16} z={-4.5} scale={2.4} rotY={0.5} />
        {/* downtown street grid + traffic */}
        <Road x1={-10} z1={10.5} x2={20} z2={10.5} w={3} />
        <Road x1={8.5} z1={-12} x2={8.5} z2={10.5} w={2.6} />
        <KitModel file="car-sedan" x={2} z={10.5} scale={0.72} />
        <KitModel file="car-suv" x={8.5} z={-3} scale={0.72} rotY={Math.PI / 2} />
        <KitModel file="car-police" x={14} z={11.8} scale={0.72} rotY={Math.PI} />
      </Suspense>
      <ContainerYard x={13} z={7} />

      {/* — journey checkpoints — */}
      <MeridianCampus />
      <ClaudeGlyph />
      <AnandaGyanServer />
      <ProtocolRing />
      <ForkField />
      <HandoffPedestal />

      {/* distant filler so travel legs aren't empty (real massing, no pencil towers) */}
      <Suspense fallback={null}>
        <KitModel file="ind-building-q" x={-26} z={-12} scale={2.4} />
        <KitModel file="c-building-skyscraper-c" x={-60} z={24} scale={1.7} rotY={0.7} />
        <KitModel file="ind-building-a" x={-84} z={-15} scale={2.4} />
        <KitModel file="c-building-skyscraper-e" x={-118} z={20} scale={1.6} rotY={-0.5} />
        <KitModel file="ind-building-t" x={-152} z={-17} scale={2.5} />
        <KitModel file="c-building-skyscraper-a" x={-190} z={24} scale={1.8} rotY={0.6} />
      </Suspense>

      {/* ambient life */}
      <People
        spots={[
          [-2.2, 8.4],
          [6.8, -1.2],
          [NODES.cp1.x + 3, NODES.cp1.z + 4.6],
          [NODES.cp1.x - 5.4, NODES.cp1.z - 2],
          [NODES.cp2.x - 3.4, NODES.cp2.z + 3.4],
          [NODES.cp2.x + 4, NODES.cp2.z - 2.6],
          [NODES.cp3.x + 3.2, NODES.cp3.z + 4.4],
          [NODES.cp4.x + 4.4, NODES.cp4.z + 6],
          [NODES.cp5.x - 3.5, NODES.cp5.z + 2],
        ]}
      />
      <Motes />
    </group>
  )
}
