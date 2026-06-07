import { Suspense, lazy } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader } from '@react-three/drei'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { useDevicePerformance } from '../../hooks/useDevicePerformance'

const NeonCity = lazy(() => import('./NeonCity'))

/**
 * Main 3D canvas wrapper — lazy-loaded for performance.
 * Fixed position behind all page content.
 */
export default function CityScene() {
  const mouse = useMouseParallax()
  const scrollProgress = useScrollProgress()
  const performanceSettings = useDevicePerformance()

  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 4, 15], fov: 60, near: 0.1, far: 100 }}
        dpr={performanceSettings.dpr}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        shadows
      >
        <color attach="background" args={['#020510']} />
        <Suspense fallback={null}>
          <NeonCity
            mouse={mouse}
            scrollProgress={scrollProgress}
            performanceSettings={performanceSettings}
          />
        </Suspense>
      </Canvas>
      <Loader
        containerStyles={{
          background: '#020510',
        }}
        innerStyles={{
          width: '200px',
          height: '2px',
          background: 'rgba(255,255,255,0.1)',
        }}
        barStyles={{
          background: 'linear-gradient(90deg, #00f0ff, #a855f7)',
          height: '2px',
        }}
        dataStyles={{
          color: '#00f0ff',
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '12px',
        }}
      />
    </div>
  )
}