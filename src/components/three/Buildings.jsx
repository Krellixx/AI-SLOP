import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { COLORS } from '../../utils/constants'

/**
 * Procedurally generates neon cyberpunk skyscrapers with animated glowing windows.
 */
function Building({ position, size, color, windowColor, delay }) {
  const meshRef = useRef()
  const windowsRef = useRef()

  const windowPositions = useMemo(() => {
    const positions = []
    const floors = Math.floor(size[1] / 0.4)
    const cols = Math.floor(size[0] / 0.3)
    for (let f = 1; f < floors; f++) {
      for (let c = 0; c < cols; c++) {
        if (Math.random() > 0.3) {
          positions.push({
            x: (c - cols / 2) * 0.3 + 0.15,
            y: f * 0.4,
            z: size[2] / 2 + 0.01,
            intensity: Math.random(),
          })
        }
      }
    }
    return positions
  }, [size])

  useFrame((state) => {
    const t = state.clock.elapsedTime + delay
    if (windowsRef.current) {
      windowsRef.current.children.forEach((child, i) => {
        const flicker = Math.sin(t * 2 + i * 0.5) * 0.3 + 0.7
        child.material.emissiveIntensity = windowPositions[i]?.intensity * flicker * 2
      })
    }
  })

  return (
    <group position={position}>
      {/* Main building body */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={color}
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={0.5}
        />
      </mesh>

      {/* Glowing edge trim */}
      <mesh position={[0, size[1] / 2, 0]}>
        <boxGeometry args={[size[0] + 0.02, 0.05, size[2] + 0.02]} />
        <meshStandardMaterial
          color={COLORS.neonCyan}
          emissive={COLORS.neonCyan}
          emissiveIntensity={1.5}
          metalness={1}
          roughness={0}
        />
      </mesh>

      {/* Animated windows */}
      <group ref={windowsRef} position={[0, -size[1] / 2, 0]}>
        {windowPositions.map((wp, i) => (
          <mesh key={i} position={[wp.x, wp.y, wp.z]}>
            <planeGeometry args={[0.15, 0.2]} />
            <meshStandardMaterial
              color={windowColor}
              emissive={windowColor}
              emissiveIntensity={wp.intensity * 2}
              transparent
              opacity={0.9}
            />
          </mesh>
        ))}
      </group>

      {/* Neon accent lines on sides */}
      <mesh position={[size[0] / 2 + 0.01, 0, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.02, size[1], 0.02]} />
        <meshStandardMaterial
          color={COLORS.neonPurple}
          emissive={COLORS.neonPurple}
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  )
}

export default function Buildings({ count = 40, scrollProgress = 0 }) {
  const groupRef = useRef()

  const buildings = useMemo(() => {
    const palette = [COLORS.darkBlue, '#0f1a2e', '#111b33', '#0d1525', '#141e36']
    const windowColors = [COLORS.windowWarm, COLORS.windowCool, COLORS.neonPurple, COLORS.neonPink]
    const items = []

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const radius = 8 + Math.random() * 20
      items.push({
        position: [
          Math.cos(angle) * radius + (Math.random() - 0.5) * 5,
          0,
          Math.sin(angle) * radius + (Math.random() - 0.5) * 5,
        ],
        size: [
          0.8 + Math.random() * 1.7,
          2 + Math.random() * 10,
          0.8 + Math.random() * 1.7,
        ],
        color: palette[Math.floor(Math.random() * palette.length)],
        windowColor: windowColors[Math.floor(Math.random() * windowColors.length)],
        delay: Math.random() * 10,
      })
    }
    return items
  }, [count])

  useFrame(() => {
    if (groupRef.current) {
      // Buildings rise into view based on scroll progress
      groupRef.current.children.forEach((child, i) => {
        const targetY = -buildings[i].size[1] / 2
        const startY = targetY - 5
        const progress = Math.min(1, scrollProgress * 3 - i * 0.02)
        child.position.y = THREE.MathUtils.lerp(startY, targetY, Math.max(0, progress))
      })
    }
  })

  return (
    <group ref={groupRef}>
      {buildings.map((b, i) => (
        <Building key={i} {...b} />
      ))}
    </group>
  )
}