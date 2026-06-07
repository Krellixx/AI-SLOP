import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { COLORS } from '../../utils/constants'

const BILLBOARDS = [
  { text: 'NEXUS', position: [8, 6, -5], color: COLORS.neonCyan, rotation: [0, -0.5, 0] },
  { text: 'FUTURE', position: [-10, 8, 3], color: COLORS.neonPurple, rotation: [0, 0.8, 0] },
  { text: '2077', position: [5, 10, 8], color: COLORS.neonPink, rotation: [0, -1.2, 0] },
  { text: 'AI+', position: [-6, 5, -8], color: COLORS.neonBlue, rotation: [0, 0.3, 0] },
]

function Billboard({ text, position, color, rotation }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    // Holographic flicker effect
    groupRef.current.children.forEach((child) => {
      if (child.material) {
        child.material.opacity = 0.7 + Math.sin(t * 3 + position[0]) * 0.15
      }
    })
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Hologram panel */}
      <mesh>
        <planeGeometry args={[3, 1.2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          transparent
          opacity={0.3}
          side={2}
        />
      </mesh>
      {/* Scan lines */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[3, 1.2]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.1}
          wireframe
        />
      </mesh>
      {/* Text */}
      <Text
        position={[0, 0, 0.02]}
        fontSize={0.5}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {text}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
          transparent
          toneMapped={false}
        />
      </Text>
      {/* Glow border */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[3.1, 1.3]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1}
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  )
}

export default function HolographicBillboards() {
  return (
    <group>
      {BILLBOARDS.map((b, i) => (
        <Billboard key={i} {...b} />
      ))}
    </group>
  )
}