import { motion, useScroll } from 'framer-motion'

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

export default ScrollProgress
