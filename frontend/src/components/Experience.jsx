import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { experience } from '../data/site'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <SectionHeader
          index="03"
          kicker="Experience"
          title="Field work,"
          accent="not only class"
          copy="A two-month IT internship at Debre Markos University: network installation, web development, and the MERN capstone."
        />

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="surface p-6 md:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-start">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                <Briefcase size={20} />
              </div>
              <div>
                <h3 className="font-heading text-3xl">{experience.title}</h3>
                <p className="mt-1 text-violet-600 dark:text-violet-300">{experience.company}</p>
              </div>
            </div>
            <p className="text-sm text-[var(--muted)]">{experience.period}</p>
          </div>
          <ul className="mt-6 space-y-3">
            {experience.points.map((item) => (
              <li key={item} className="flex gap-3 text-[var(--muted)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                {item}
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  )
}

export default Experience
