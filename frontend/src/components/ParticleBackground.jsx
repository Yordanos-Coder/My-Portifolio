const ParticleBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="grid-fade absolute inset-0 opacity-70 dark:opacity-100" />
      <div className="absolute -left-24 top-24 h-72 w-72 animate-float rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl" style={{ animation: 'float 11s ease-in-out infinite reverse' }} />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
    </div>
  )
}

export default ParticleBackground
