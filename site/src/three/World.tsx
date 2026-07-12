// Assembles the full isometric world.
import DotFloor from './DotFloor'
import DataLine from './DataLine'
import {
  AnandaGyanServer,
  AskHQ,
  Building,
  ContainerYard,
  ForkField,
  MeridianCampus,
  Motes,
  People,
  ProtocolRing,
  ShadowBlob,
  SplitPlatforms,
} from './pieces'
import { NODES } from './map'

export default function World() {
  return (
    <group>
      {/* light — bright and airy, VECTR-style: white tops, soft blue-gray sides */}
      <hemisphereLight args={['#ffffff', '#c9dbe9', 0.9]} />
      <directionalLight position={[60, 90, 30]} intensity={0.6} />
      <ambientLight intensity={0.22} />

      {/* ground — near-white ice blue like VECTR's stage */}
      <mesh position={[-62, -0.02, 5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[520, 340]} />
        <meshStandardMaterial color="#e9f2f8" roughness={1} />
      </mesh>
      <DotFloor />

      {/* the coral data-line — the through-line of the story */}
      <DataLine />

      {/* cluster shadows */}
      <ShadowBlob x={3} z={3} r={15} />
      <ShadowBlob x={NODES.meridian.x} z={NODES.meridian.z} r={16} />
      <ShadowBlob x={NODES.ask.x} z={NODES.ask.z} r={10} />
      <ShadowBlob x={NODES.retrieve.x} z={NODES.retrieve.z} r={13} />
      <ShadowBlob x={NODES.prove.x} z={NODES.prove.z} r={12} />
      <ShadowBlob x={NODES.split.x} z={NODES.split.z} r={13} />
      <ShadowBlob x={NODES.fork.x} z={NODES.fork.z} r={17} />

      {/* — hero city — */}
      <Building x={0} z={0} w={3.2} h={8.5} d={3.2} tiers={3} />
      <Building x={4.6} z={2.2} w={3.4} h={5.6} d={3.4} tiers={2} />
      <Building x={-3.6} z={4.4} w={2.6} h={6.6} d={2.6} tiers={2} />
      <Building x={1.4} z={6.2} w={2.4} h={3.6} d={2.4} tiers={1} />
      <Building x={-5.2} z={-3.4} w={2.8} h={4.6} d={2.8} tiers={2} />
      <Building x={12} z={-8} w={2.4} h={3.2} d={2.4} tiers={1} />
      <Building x={16} z={-4.5} w={2.0} h={2.6} d={2.0} tiers={1} />
      <ContainerYard x={13} z={7} />
      <People
        spots={[
          [-2.2, 8.4],
          [6.8, -1.2],
          [-7.2, 1.8],
          [2.6, -4.2],
        ]}
      />

      {/* — journey nodes — */}
      <MeridianCampus />
      <AskHQ />
      <AnandaGyanServer />
      <ProtocolRing />
      <SplitPlatforms />
      <ForkField />

      {/* scattered ambient life along the route */}
      <People
        spots={[
          [NODES.meridian.x + 3, NODES.meridian.z + 4.6],
          [NODES.meridian.x - 5.4, NODES.meridian.z - 2],
          [NODES.ask.x + 2.6, NODES.ask.z + 3],
          [NODES.retrieve.x - 3.4, NODES.retrieve.z + 3.4],
          [NODES.retrieve.x + 4, NODES.retrieve.z - 2.6],
          [NODES.prove.x + 3.2, NODES.prove.z + 4.4],
          [NODES.split.x - 1.4, NODES.split.z + 5.4],
          [NODES.fork.x + 4.4, NODES.fork.z + 6],
        ]}
      />

      {/* drifting light-motes: quiet, original atmosphere */}
      <Motes />
    </group>
  )
}
