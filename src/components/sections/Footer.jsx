import { NAV_LINKS } from '../../utils/constants'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="font-display text-2xl font-bold gradient-text">NEXUS</span>
            <p className="text-white/30 text-sm mt-2">
              Building the digital frontier, one pixel at a time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/40 hover:text-neon-cyan transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {['Twitter', 'GitHub', 'Discord'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-white/30 hover:text-white/60 transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 text-center">
          <p className="text-white/20 text-xs">
            &copy; {new Date().getFullYear()} NEXUS Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}