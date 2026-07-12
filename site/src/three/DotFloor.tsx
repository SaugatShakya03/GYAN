// VECTR-style animated dot-grid floor: dots glow near the data-line head
// and softly around the camera focus.
import { useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { scrollState } from '../lib/store'

const VERT = /* glsl */ `
varying vec2 vXZ;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vXZ = wp.xz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`

const FRAG = /* glsl */ `
varying vec2 vXZ;
uniform float uTime;
uniform vec2 uHead;
uniform vec2 uFocus;
uniform vec3 uColorA;
uniform vec3 uColorB;
void main() {
  float sp = 2.6;
  vec2 g = fract(vXZ / sp) - 0.5;
  float d = length(g);
  float dotm = smoothstep(0.24, 0.12, d);

  float dh = distance(vXZ, uHead);
  float df = distance(vXZ, uFocus);
  float glowHead = exp(-dh * dh / 95.0);
  float glowFocus = exp(-df * df / 320.0) * 0.16;
  float shimmer = 0.018 * (sin(uTime * 1.3 + vXZ.x * 0.33 + vXZ.y * 0.29) * 0.5 + 0.5);

  float a = dotm * (glowHead * 1.05 + glowFocus + shimmer);
  if (a < 0.012) discard;
  vec3 col = mix(uColorA, uColorB, clamp(glowHead * 1.2, 0.0, 1.0));
  gl_FragColor = vec4(col, min(a, 0.85));
}
`

export default function DotFloor() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: {
          uTime: { value: 0 },
          uHead: { value: new THREE.Vector2(4, 3) },
          uFocus: { value: new THREE.Vector2(2, 2) },
          uColorA: { value: new THREE.Color('#9fd2f2') },
          uColorB: { value: new THREE.Color('#2f5bff') },
        },
      }),
    [],
  )
  useFrame((s) => {
    mat.uniforms.uTime.value = s.clock.elapsedTime
    mat.uniforms.uHead.value.set(scrollState.head.x, scrollState.head.z)
    mat.uniforms.uFocus.value.set(scrollState.focus.x, scrollState.focus.z)
  })
  return (
    <mesh
      position={[-62, 0.02, 4]}
      rotation={[-Math.PI / 2, 0, 0]}
      material={mat}
    >
      <planeGeometry args={[460, 280]} />
    </mesh>
  )
}
