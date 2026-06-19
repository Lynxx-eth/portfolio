import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, MeshDistortMaterial, Sparkles } from '@react-three/drei'

/**
 * Central morphing crystal: a distorted icosahedron wrapped in a glowing
 * wireframe shell, drifting and reacting to the pointer. Rendered on a
 * transparent canvas behind the hero content.
 */
function Crystal() {
  const group = useRef(null)

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    group.current.rotation.y = t * 0.18
    group.current.rotation.x = Math.sin(t * 0.25) * 0.15
    // Subtle parallax toward the pointer.
    group.current.position.x += (state.pointer.x * 0.6 - group.current.position.x) * 0.03
    group.current.position.y += (state.pointer.y * 0.4 - group.current.position.y) * 0.03
  })

  return (
    <group ref={group}>
      {/* Solid distorted core */}
      <Icosahedron args={[1.4, 8]}>
        <MeshDistortMaterial
          color="#22d3ee"
          emissive="#0ea5b7"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.8}
          distort={0.35}
          speed={1.6}
        />
      </Icosahedron>
      {/* Glowing wireframe shell */}
      <Icosahedron args={[1.75, 1]}>
        <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.35} />
      </Icosahedron>
      <Sparkles count={40} scale={6} size={2} speed={0.4} color="#22d3ee" />
    </group>
  )
}

export default function Hero3D() {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={2.2} color="#22d3ee" />
      <pointLight position={[-5, -3, 2]} intensity={1.6} color="#a855f7" />
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.8}>
        <Crystal />
      </Float>
    </Canvas>
  )
}
