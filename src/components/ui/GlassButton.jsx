import { motion } from 'framer-motion'

export default function GlassButton({
  children,
  variant = 'primary',
  className = '',
  onClick,
  ...props
}) {
  const variants = {
    primary:
      'glass-strong neon-glow-cyan text-white hover:bg-cyan-500/10 border-cyan-500/30',
    secondary:
      'glass text-white/80 hover:text-white hover:bg-white/5 border-white/10',
  }

  return (
    <motion.button
      className={`
        px-8 py-3.5 rounded-xl font-medium text-sm tracking-wide
        border transition-colors duration-300 cursor-pointer
        ${variants[variant]} ${className}
      `}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  )
}