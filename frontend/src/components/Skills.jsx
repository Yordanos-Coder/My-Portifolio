import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Atom, Binary, Braces, Coffee, Database, Layers, Server, Workflow } from 'lucide-react'
import SectionHeader from './SectionHeader'

const groups = [
  {
    title: 'Product stack',
    note: 'Interface and API',
    skills: [
      { name: 'React', icon: Atom },
      { name: 'Next.js', icon: Layers },
      { name: 'Node.js', icon: Server },
      { name: 'Express', icon: Workflow },
      { name: 'MongoDB', icon: Database },
    ],
  },
  {
    title: 'Languages',
    note: 'Coursework and projects',
    skills: [
      { name: 'JavaScript', icon: Braces },
      { name: 'Java', icon: Coffee },
      { name: 'Python', icon: Braces },
      { name: 'C++', icon: Binary },
    ],
  },
]

const ticker = ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Java', 'Python', 'C++', 'Tailwind CSS']

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <SectionHeader
          index="04"
          kicker="Skills"
          title="Tools I use"
          accent="to ship"
          copy="The public project ships with React, Node.js, Express, and MongoDB. Next.js is part of the interface work I use alongside that stack. Java, Python, and C++ come from the degree."
        />

        <div className="relative mb-8 overflow-hidden rounded-full border border-[var(--border)] py-3">
          <div className="flex w-max animate-marquee gap-8 whitespace-nowrap pr-8 text-sm uppercase tracking-[0.22em] text-[var(--muted)]">
            {[...ticker, ...ticker].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-8">
                {item}
                <span className="text-cyan-400">·</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.07 }}
              className="surface p-6"
            >
              <div className="mb-5 flex items-baseline justify-between gap-3">
                <h3 className="font-heading text-2xl">{group.title}</h3>
                <span className="text-xs uppercase tracking-widest text-[var(--muted)]">{group.note}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-3 rounded-2xl border border-[var(--border)] px-3 py-3 transition hover:-translate-y-0.5 hover:border-violet-400/50"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/15 to-cyan-400/15 text-violet-600 transition group-hover:from-violet-600 group-hover:to-blue-600 group-hover:text-white dark:text-violet-300">
                      <skill.icon size={18} />
                    </span>
                    <span className="text-sm font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
