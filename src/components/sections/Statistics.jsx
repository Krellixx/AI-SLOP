import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { STATS } from '../../utils/constants'

function AnimatedCounter({ value, suffix, decimals, isActive }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isActive) return

    let start = 0
    const duration = 2000
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      start = eased * value
      setDisplay(start)

      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [isActive, value])

  return (
    <span className="font-display text-5xl md:text-6xl font-black gradient-text">
      {display.toFixed(decimals)}
      <span className="text-3xl md:text-4xl">{suffix}</span>
    </span>
  )
}

export default function Statistics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="stats" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          tag="Metrics"
          title="By the Numbers"
          subtitle="Performance metrics that speak louder than words."
        />

        <motion.div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl p-8 text-center neon-glow-cyan"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals}
                isActive={isInView}
              />
              <p className="text-white/50 text-sm mt-3 tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}