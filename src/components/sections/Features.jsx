import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Shield, Globe, Cpu, Layers, Sparkles } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { FEATURES } from '../../utils/constants'

const iconMap = { Zap, Shield, Globe, Cpu, Layers, Sparkles }

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          tag="Capabilities"
          title="Engineered for Tomorrow"
          subtitle="Cutting-edge features designed to push the boundaries of what's possible in digital experiences."
        />

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon]
            return (
              <motion.div key={feature.title} variants={cardVariants}>
                <GlassCard className="h-full group cursor-default">
                  <div className="w-12 h-12 rounded-xl glass-strong flex items-center justify-center mb-5 group-hover:neon-glow-cyan transition-shadow duration-500">
                    <Icon className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-white/50 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}