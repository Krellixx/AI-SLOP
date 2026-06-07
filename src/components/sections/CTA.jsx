import { motion } from 'framer-motion'
import GlassButton from '../ui/GlassButton'

export default function CTA() {
  return (
    <section id="cta" className="relative py-32 px-6 z-10">
      <motion.div
        className="max-w-4xl mx-auto text-center glass-strong rounded-3xl p-12 md:p-16 neon-glow-purple"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
          Ready to Build the Future?
        </h2>
        <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
          Join thousands of innovators creating the next generation of immersive digital experiences.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <GlassButton variant="primary">Start Your Journey</GlassButton>
          <GlassButton variant="secondary">Schedule a Demo</GlassButton>
        </div>
      </motion.div>
    </section>
  )
}