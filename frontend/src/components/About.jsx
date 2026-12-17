import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionHeader from './SectionHeader'
import { site } from '../data/site'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const facts = [
    { label: 'Degree', value: 'BSc Computer Science' },
    { label: 'University', value: 'Debre Tabor University' },
    { label: 'CGPA', value: '3.67 / 4.00' },
    { label: 'Languages', value: site.languages.join(' · ') },
  ]

  const interests = [
    'Full-stack product work with React, Node.js, and MongoDB',
    'Interfaces and APIs that operations teams can run day to day',
    'Junior roles, internships, and remote collaboration',
  ]

  return (
    <section id="about" className="relative px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <SectionHeader
          index="01"
          kicker="About"
          title="Software with"
          accent="intent"
          copy="I care about systems that are easy to operate: clear interfaces, predictable APIs, and code another engineer can inherit."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="surface p-7 md:p-10"
          >
            <p className="text-lg leading-relaxed text-[var(--muted)]">
              I&apos;m <span className="font-semibold text-[var(--text)]">{site.fullName}</span>, a Computer Science graduate based in {site.location}. I build with the MERN stack, and my internship at Debre Markos University covered network installation and web development.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
              My senior project is a vehicle insurance operations platform — policies, claims, documents, and role-based dashboards — not a tutorial clone. I like the hard edges: authentication, data models, and the last stretch of the interface.
            </p>
            <ul className="mt-6 space-y-3">
              {interests.map((item) => (
                <li key={item} className="flex gap-3 text-[var(--muted)]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08 }}
            className="grid grid-cols-2 gap-3"
          >
            {facts.map((fact) => (
              <div key={fact.label} className="surface p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">{fact.label}</p>
                <p className="mt-2 font-heading text-xl leading-snug">{fact.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
