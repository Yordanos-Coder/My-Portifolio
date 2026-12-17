import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { education } from '../data/site'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <SectionHeader
          index="02"
          kicker="Education"
          title="Debre Tabor"
          accent="University"
          copy="A computer science degree grounded in algorithms, systems, and a full-stack senior project."
        />

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="surface overflow-hidden p-6 md:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-start">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white">
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="font-heading text-3xl md:text-4xl">{education.degree}</h3>
                <p className="mt-1 text-violet-600 dark:text-violet-300">{education.school}</p>
              </div>
            </div>
            <div className="text-left md:text-right">
              <p className="text-sm text-[var(--muted)]">{education.period}</p>
              <p className="mt-1 font-heading text-3xl text-gradient">{education.cgpa}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-[var(--muted)]">Exit exam {education.exitExam}</p>
            </div>
          </div>
          <ul className="mt-6 space-y-3">
            {education.points.map((item) => (
              <li key={item} className="flex gap-3 text-[var(--muted)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                {item}
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  )
}

export default Education
