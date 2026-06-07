import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Quote } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { TESTIMONIALS } from '../../utils/constants'

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="testimonials" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          tag="Voices"
          title="What They Say"
          subtitle="Hear from the visionaries who've stepped into the future with us."
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, i) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2 }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <GlassCard className="h-full" hover={false}>
                  <Quote className="w-8 h-8 text-neon-purple/40 mb-4" />
                  <p className="text-white/70 leading-relaxed mb-6 text-sm italic">
                    "{item.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full glass-strong flex items-center justify-center text-xs font-bold text-neon-cyan">
                      {item.avatar}
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{item.author}</p>
                      <p className="text-white/40 text-xs">{item.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}