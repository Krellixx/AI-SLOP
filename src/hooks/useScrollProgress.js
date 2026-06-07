import { useState, useEffect } from 'react'

/**
 * Returns normalized scroll progress (0 to 1) for camera and scene animation.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const current = scrollHeight > 0 ? window.scrollY / scrollHeight : 0
      setProgress(Math.min(1, Math.max(0, current)))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}