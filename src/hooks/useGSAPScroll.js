import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Initializes GSAP ScrollTrigger animations for all page sections.
 * Handles parallax, fade/slide reveals, and progress-based effects.
 */
export function useGSAPScroll() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section fade and slide reveals
      const sections = gsap.utils.toArray('section')
      sections.forEach((section) => {
        if (section.id === 'hero') return

        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
        })
      })

      // Parallax depth on feature cards
      gsap.utils.toArray('.glass').forEach((card) => {
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
          y: -20,
          ease: 'none',
        })
      })

      // Horizontal gallery scroll enhancement
      const gallery = document.querySelector('.gallery-scroll')
      if (gallery) {
        const totalScroll = gallery.scrollWidth - gallery.clientWidth
        gsap.to(gallery, {
          scrollTrigger: {
            trigger: '#showcase',
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
          },
          scrollLeft: totalScroll * 0.3,
          ease: 'none',
        })
      }

      // Stats section glow pulse on scroll
      gsap.utils.toArray('#stats .glass').forEach((stat, i) => {
        gsap.from(stat, {
          scrollTrigger: {
            trigger: stat,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'back.out(1.7)',
        })
      })
    })

    return () => ctx.revert()
  }, [])
}