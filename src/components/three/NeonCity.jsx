import { Suspense } from 'react'
import Buildings from './Buildings'
import FlyingVehicles from './FlyingVehicles'
import Particles from './Particles'
import HolographicBillboards from './HolographicBillboards'
import CameraController from './CameraController'
import PostProcessingEffects from './PostProcessing'
import { COLORS } from '../../utils/constants'

/**
 * Complete neon cyberpunk city scene with all 3D elements.
 */
export default function NeonCity({
  mouse,
  scrollProgress,
  performanceSettings,
}) {
  const {
    particleCount,
    enableBloom,
    enableDOF,
    enableChromaticAberration,
    buildingCount,
    vehicleCount,
    isMobile,
  } = performanceSettings

  return (
    <>
      {/* Atmospheric fog */}
      <fog attach="fog" args={[COLORS.fog, 10, 50]} />

      {/* Scene lighting */}
      <ambientLight intensity={0.15} color="#1a1a3e" />
      <directionalLight
        position={[10, 20, 10]}
        intensity={0.3}
        color="#4a6fa5"
        castShadow
      />
      <pointLight position={[0, 10, 0]} intensity={1} color={COLORS.neonCyan} distance={30} />
      <pointLight position={[-15, 5, -10]} intensity={0.8} color={COLORS.neonPurple} distance={25} />
      <pointLight position={[15, 8, 5]} intensity={0.6} color={COLORS.neonPink} distance={20} />

      {/* Ground plane with reflective surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#050816"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Wet ground reflection effect */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color={COLORS.neonCyan}
          emissive={COLORS.neonCyan}
          emissiveIntensity={0.02}
          transparent
          opacity={0.05}
          metalness={1}
          roughness={0}
        />
      </mesh>

      <Suspense fallback={null}>
        <Buildings count={buildingCount} scrollProgress={scrollProgress} />
        <FlyingVehicles count={vehicleCount} />
        <Particles count={particleCount} />
        <HolographicBillboards />
      </Suspense>

      <CameraController
        mouse={mouse}
        scrollProgress={scrollProgress}
        isMobile={isMobile}
      />

      <PostProcessingEffects
        enableBloom={enableBloom}
        enableDOF={enableDOF}
        enableChromaticAberration={enableChromaticAberration}
      />
    </>
  )
}