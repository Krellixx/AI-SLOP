import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Cinematic camera with fly-through motion, mouse parallax, and scroll-based movement.
 */
export default function CameraController({
  mouse = { x: 0, y: 0 },
  scrollProgress = 0,
  isMobile = false,
}) {
  const { camera } = useThree()
  const targetPosition = useRef(new THREE.Vector3())
  const targetLookAt = useRef(new THREE.Vector3())
  const currentLookAt = useRef(new THREE.Vector3(0, 3, 0))

  useFrame((_, delta) => {
    const parallaxStrength = isMobile ? 0.3 : 1

    // Base cinematic fly-through path
    const t = performance.now() * 0.0001
    const scrollOffset = scrollProgress * 30

    const baseX = Math.sin(t) * 2 + mouse.x * parallaxStrength
    const baseY = 4 + Math.sin(t * 0.5) * 0.5 + mouse.y * parallaxStrength * 0.5
    const baseZ = 15 - scrollOffset + Math.cos(t * 0.3) * 2

    targetPosition.current.set(baseX, baseY, baseZ)
    targetLookAt.current.set(
      mouse.x * parallaxStrength * 2,
      3 + mouse.y * parallaxStrength,
      -10 - scrollOffset * 0.5
    )

    // Smooth camera interpolation
    camera.position.lerp(targetPosition.current, delta * 2)
    currentLookAt.current.lerp(targetLookAt.current, delta * 3)
    camera.lookAt(currentLookAt.current)
  })

  return null
}