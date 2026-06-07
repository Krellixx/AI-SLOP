import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { COLORS } from '../../utils/constants'

function Vehicle({ path, speed, color, scale = 1 }) {
  const ref = useRef()
  const progress = useRef(Math.random())

  useFrame((_, delta) => {
    if (!ref.current) return
    progress.current += speed * delta
    if (progress.current > 1) progress.current = 0

    const t = progress.current
    const point = path.getPointAt(t)
    const tangent = path.getTangentAt(t)

    ref.current.position.copy(point)
    ref.current.lookAt(point.clone().add(tangent))
  })

  return (
    <group ref={ref} scale={scale}>
      {/* Vehicle body */}
      <mesh>
        <boxGeometry args={[0.6, 0.15, 0.3]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      {/* Engine glow */}
      <mesh position={[-0.35, 0, 0]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={3}
        />
      </mesh>
      {/* Light trail */}
      <mesh position={[-0.5, 0, 0]}>
        <boxGeometry args={[0.4, 0.02, 0.02]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  )
}

export default function FlyingVehicles({ count = 6 }) {
  const vehicles = useMemo(() => {
    const colors = [COLORS.neonCyan, COLORS.neonPurple, COLORS.neonPink, COLORS.neonBlue]
    const items = []

    for (let i = 0; i < count; i++) {
      const points = []
      const numPoints = 4 + Math.floor(Math.random() * 3)
      const baseY = 3 + Math.random() * 8
      const baseX = (Math.random() - 0.5) * 30
      const baseZ = (Math.random() - 0.5) * 30

      for (let j = 0; j < numPoints; j++) {
        points.push(
          new THREE.Vector3(
            baseX + (Math.random() - 0.5) * 20,
            baseY + (Math.random() - 0.5) * 3,
            baseZ + (Math.random() - 0.5) * 20
          )
        )
      }

      items.push({
        path: new THREE.CatmullRomCurve3(points, true),
        speed: 0.02 + Math.random() * 0.04,
        color: colors[i % colors.length],
        scale: 0.8 + Math.random() * 0.4,
      })
    }
    return items
  }, [count])

  return (
    <group>
      {vehicles.map((v, i) => (
        <Vehicle key={i} {...v} />
      ))}
    </group>
  )
}