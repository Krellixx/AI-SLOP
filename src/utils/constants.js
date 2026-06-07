// Color palette for the cyberpunk city
export const COLORS = {
  neonCyan: '#00f0ff',
  neonPurple: '#a855f7',
  neonPink: '#ec4899',
  neonBlue: '#3b82f6',
  darkBlue: '#0a1628',
  fog: '#050816',
  windowWarm: '#ffd700',
  windowCool: '#00f0ff',
}

// Building generation config
export const BUILDING_CONFIG = {
  count: 40,
  minHeight: 2,
  maxHeight: 12,
  minWidth: 0.8,
  maxWidth: 2.5,
  spread: 50,
}

// Feature cards data
export const FEATURES = [
  {
    icon: 'Zap',
    title: 'Lightning Fast',
    description: 'Optimized rendering pipelines deliver buttery-smooth 60 FPS experiences across all devices.',
  },
  {
    icon: 'Shield',
    title: 'Secure by Design',
    description: 'Enterprise-grade security architecture protecting your data with quantum-resistant encryption.',
  },
  {
    icon: 'Globe',
    title: 'Global Scale',
    description: 'Distributed infrastructure spanning 200+ edge locations for sub-millisecond latency worldwide.',
  },
  {
    icon: 'Cpu',
    title: 'AI Powered',
    description: 'Neural networks and machine learning models that adapt and evolve with your digital ecosystem.',
  },
  {
    icon: 'Layers',
    title: 'Modular Architecture',
    description: 'Composable microservices designed for infinite scalability and seamless integration.',
  },
  {
    icon: 'Sparkles',
    title: 'Immersive UX',
    description: 'Cinematic interfaces that blur the line between reality and the digital frontier.',
  },
]

// Technology stack data
export const TECHNOLOGIES = [
  { name: 'React', color: '#61dafb', position: [0, 0, 0] },
  { name: 'Three.js', color: '#ffffff', position: [3, 1, -1] },
  { name: 'WebGL', color: '#990000', position: [-3, -0.5, 1] },
  { name: 'Node.js', color: '#68a063', position: [1.5, -1.5, 2] },
  { name: 'TypeScript', color: '#3178c6', position: [-2, 1.5, -2] },
  { name: 'GraphQL', color: '#e535ab', position: [2.5, 0.5, -3] },
]

// Showcase projects
export const PROJECTS = [
  {
    title: 'Neon Horizon',
    category: 'Immersive Web',
    description: 'A fully interactive 3D cityscape experience with real-time ray tracing.',
    gradient: 'from-cyan-500/20 to-purple-600/20',
    accent: '#00f0ff',
  },
  {
    title: 'Quantum Interface',
    category: 'AI Dashboard',
    description: 'Neural network visualization platform with predictive analytics.',
    gradient: 'from-purple-500/20 to-pink-600/20',
    accent: '#a855f7',
  },
  {
    title: 'Stellar Protocol',
    category: 'Blockchain',
    description: 'Decentralized identity system with holographic verification.',
    gradient: 'from-blue-500/20 to-cyan-600/20',
    accent: '#3b82f6',
  },
  {
    title: 'Aurora Engine',
    category: 'Game Engine',
    description: 'Next-gen rendering engine with volumetric lighting and physics.',
    gradient: 'from-pink-500/20 to-purple-600/20',
    accent: '#ec4899',
  },
  {
    title: 'Cipher Vault',
    category: 'Security',
    description: 'Zero-knowledge encryption suite for enterprise data protection.',
    gradient: 'from-cyan-500/20 to-blue-600/20',
    accent: '#00f0ff',
  },
]

// Statistics
export const STATS = [
  { value: 99.9, suffix: '%', label: 'Uptime SLA', decimals: 1 },
  { value: 2.4, suffix: 'M+', label: 'Active Users', decimals: 1 },
  { value: 150, suffix: '+', label: 'Countries Served', decimals: 0 },
  { value: 50, suffix: 'ms', label: 'Avg Response', decimals: 0 },
]

// Testimonials
export const TESTIMONIALS = [
  {
    quote: 'NEXUS transformed our digital presence into something truly otherworldly. The immersive experience captivated our users instantly.',
    author: 'Sarah Chen',
    role: 'CTO, Stellar Dynamics',
    avatar: 'SC',
  },
  {
    quote: 'The level of polish and cinematic quality is unmatched. Our conversion rates increased by 340% after launching with NEXUS.',
    author: 'Marcus Webb',
    role: 'VP Product, Quantum Labs',
    avatar: 'MW',
  },
  {
    quote: 'Working with NEXUS felt like stepping into the future. Their team delivered a sci-fi masterpiece that actually performs flawlessly.',
    author: 'Elena Rodriguez',
    role: 'Creative Director, Aurora Studios',
    avatar: 'ER',
  },
]

// Navigation links
export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Technology', href: '#technology' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Stats', href: '#stats' },
  { label: 'Testimonials', href: '#testimonials' },
]