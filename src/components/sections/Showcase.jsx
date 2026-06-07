import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { PROJECTS } from '../../utils/constants'

export default function Showcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section id="showcase" className="relative py-32 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          tag="Portfolio"
          title="Featured Projects"
          subtitle="Explore our latest work at the intersection of technology and cinematic storytelling."
        />
      </div>

      {/* Horizontal scroll gallery */}
      <motion.div
        ref={ref}
        className="gallery-scroll flex gap-6 px-6 pb-4 overflow-x-auto snap-x snap-mandatory"
        initial={{ opacity: 0, x: 100 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="flex-shrink-0 w-6" />
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            className="flex-shrink-0 w-80 md:w-96 snap-center"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -12 }}
          >
            <div className="glass rounded-2xl overflow-hidden group cursor-pointer h-full">
              {/* Project visual */}
              <div
                className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${project.accent}40, transparent 70%)`,
                  }}
                />
                {/* Grid overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <div className="absolute bottom-4 left-4">
                  <span
                    className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full glass"
                    style={{ color: project.accent }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project info */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                  View Project <ArrowRight size={16} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        <div className="flex-shrink-0 w-6" />
      </motion.div>
    </section>
  )
}