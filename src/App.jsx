import { Suspense, lazy } from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import Features from './components/sections/Features'
import Technology from './components/sections/Technology'
import Showcase from './components/sections/Showcase'
import Statistics from './components/sections/Statistics'
import Testimonials from './components/sections/Testimonials'
import CTA from './components/sections/CTA'
import Footer from './components/sections/Footer'
import { useGSAPScroll } from './hooks/useGSAPScroll'

// Lazy load the heavy 3D scene for performance
const CityScene = lazy(() => import('./components/three/CityScene'))

export default function App() {
  useGSAPScroll()

  return (
    <div className="relative min-h-screen bg-cyber-darker">
      {/* 3D Background Scene */}
      <Suspense fallback={
        <div className="canvas-container flex items-center justify-center">
          <div className="text-neon-cyan font-display text-sm animate-pulse">
            Initializing NEXUS...
          </div>
        </div>
      }>
        <CityScene />
      </Suspense>

      {/* UI Overlay */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Features />
        <Technology />
        <Showcase />
        <Statistics />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </div>
  )
}