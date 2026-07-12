// Assembles the full isometric world on the new 210-unit journey spine.
import DotFloor from './DotFloor'
import DataLine from './DataLine'
import {
  AnandaGyanServer,
  Building,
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
      {/* light — bright and airy: white tops, soft blue-gray sides */}
      <hemisphereLight args={['#ffffff', '#c9dbe9', 0.9]} />
      <directionalLight position={[60, 90, 30]} intensity={0.6} />
      <ambientLight intensity={0.22} />

      {/* ground — near-white ice blue */}
      <mesh position={[-100, -0.02, 4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[600, 340]} />
        <meshStandardMaterial color="#e9f2f8" roughness={1} />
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

      {/* — hero city (origin) — */}
      <Building x={0} z={0} w={3.2} h={8.5} d={3.2} tiers={3} />
      <Building x={4.6} z={2.2} w={3.4} h={5.6} d={3.4} tiers={2} />
      <Building x={-3.6} z={4.4} w={2.6} h={6.6} d={2.6} tiers={2} />
      <Building x={1.4} z={6.2} w={2.4} h={3.6} d={2.4} tiers={1} />
      <Building x={-5.2} z={-3.4} w={2.8} h={4.6} d={2.8} tiers={2} />
      <Building x={12} z={-8} w={2.4} h={3.2} d={2.4} tiers={1} />
      <Building x={16} z={-4.5} w={2.0} h={2.6} d={2.0} tiers={1} />
      <ContainerYard x={13} z={7} />

      {/* — journey checkpoints — */}
      <MeridianCampus />
      <ClaudeGlyph />
      <AnandaGyanServer />
      <ProtocolRing />
      <ForkField />
      <HandoffPedestal />

      {/* distant filler so travel legs aren't empty */}
      <Building x={-26} z={-12} w={2.6} h={4} d={2.6} tiers={1} />
      <Building x={-60} z={22} w={2.4} h={3.4} d={2.4} tiers={1} />
      <Building x={-84} z={-14} w={2.8} h={5} d={2.8} tiers={2} />
      <Building x={-118} z={18} w={2.4} h={3.6} d={2.4} tiers={1} />
      <Building x={-152} z={-16} w={2.6} h={4.2} d={2.6} tiers={1} />
      <Building x={-190} z={22} w={2.4} h={3.2} d={2.4} tiers={1} />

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
