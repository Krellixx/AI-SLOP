import { useState, useEffect } from 'react'

/**
 * Detects device performance tier and returns optimized settings
 * for particle count, post-processing, and rendering quality.
 */
export function useDevicePerformance() {
  const [settings, setSettings] = useState({
    particleCount: 2000,
    enableBloom: true,
    enableDOF: true,
    enableChromaticAberration: true,
    enableMotionBlur: false,
    dpr: [1, 2],
    buildingCount: 40,
    vehicleCount: 6,
    isMobile: false,
    isLowEnd: false,
  })

  useEffect(() => {
    const isMobile = window.innerWidth < 768 || 'ontouchstart' in window
    const isLowEnd =
      navigator.hardwareConcurrency <= 4 ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4)

    if (isMobile || isLowEnd) {
      setSettings({
        particleCount: isMobile ? 500 : 1000,
        enableBloom: true,
        enableDOF: false,
        enableChromaticAberration: false,
        enableMotionBlur: false,
        dpr: isMobile ? [1, 1.5] : [1, 1.5],
        buildingCount: isMobile ? 20 : 30,
        vehicleCount: isMobile ? 3 : 4,
        isMobile,
        isLowEnd,
      })
    } else {
      setSettings({
        particleCount: 2000,
        enableBloom: true,
        enableDOF: true,
        enableChromaticAberration: true,
        enableMotionBlur: false,
        dpr: [1, 2],
        buildingCount: 40,
        vehicleCount: 6,
        isMobile: false,
        isLowEnd: false,
      })
    }
  }, [])

  return settings
}