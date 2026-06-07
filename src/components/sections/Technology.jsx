import { Suspense, lazy } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import SectionHeading from '../ui/SectionHeading'
import { TECHNOLOGIES } from '../../utils/constants'

const TechSpheres = lazy(() => import('../three/TechSpheres'))

export default function Technology() {
  return (
    <section id="technology" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          tag="Stack"
          title="Powered by Innovation"
          subtitle="A carefully curated technology stack built for performance, scalability, and visual excellence."
        />

        <div className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden glass">
          <Canvas
            camera={{ position: [0, 0, 8], fov: 50 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
          >
            <color attach="background" args={['transparent']} />
            <ambientLight intensity={0.3} />
            <pointLight position={[5, 5, 5]} intensity={1} color="#00f0ff" />
            <pointLight position={[-5, -5, 5]} intensity={0.5} color="#a855f7" />
            <Suspense fallback={null}>
              <TechSpheres technologies={TECHNOLOGIES} />
            </Suspense>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.5}
              maxPolarAngle={Math.PI / 1.5}
              minPolarAngle={Math.PI / 4}
            />
          </Canvas>

          {/* Overlay gradient */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-cyber-darker/80 via-transparent to-cyber-darker/40" />
        </div>
      </div>
    </section>
  )
}