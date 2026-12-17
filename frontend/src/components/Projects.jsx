import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiGithub } from 'react-icons/fi'
import SectionHeader from './SectionHeader'
import { vimsRepo } from '../data/site'

const outcomes = [
  { index: '01', title: 'Policy records', body: 'Create and track vehicle insurance policies in one system instead of scattered files.' },
  { index: '02', title: 'Claims intake', body: 'Structured claim submission, document upload, and status tracking for staff review.' },
  { index: '03', title: 'Role-based access', body: 'Separate views for customers, staff, and administrators, with JWT authentication.' },
]

const stack = ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Chapa', 'Docker']

const portfolioStack = ['React', 'Vite', 'Tailwind CSS', 'Framer Motion']

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <SectionHeader
          index="05"
          kicker="Selected work"
          title="One system,"
          accent="end to end"
          copy="Two public pieces of work: the senior capstone on GitHub, and this portfolio, which is the live site. VIMS does not have a hosted demo yet."
        />

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]"
        >
          <div className="grid lg:grid-cols-2">
            <ProductPreview />
            <div className="flex flex-col justify-center p-7 md:p-11">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-300">
                Senior project · MERN
              </p>
              <h3 className="mt-3 font-heading text-3xl md:text-4xl">Online Vehicle Insurance Management System</h3>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                VIMS is a full-stack platform for vehicle insurance operations: policies, claims, Chapa payments, and English and Amharic interfaces. The repository includes the React client, Express API, and Docker setup. There is no public live URL.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={vimsRepo} target="_blank" rel="noopener noreferrer" className="btn-solid">
                  <FiGithub />
                  View on GitHub
                </a>
                <a href="#contact" className="btn-ghost">
                  Request a walkthrough
                </a>
              </div>
            </div>
          </div>
          <div className="grid gap-px border-t border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
            {outcomes.map((item) => (
              <div key={item.title} className="bg-[var(--bg)] p-6">
                <p className="text-[11px] tracking-[0.2em] text-violet-500">{item.index}</p>
                <h4 className="mt-2 font-heading text-xl">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
              </div>
            ))}
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.08 }}
          className="surface mt-6 grid gap-6 p-7 md:grid-cols-[1.4fr_0.8fr] md:p-8"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-300">
              Live · this website
            </p>
            <h3 className="mt-3 font-heading text-3xl">Personal portfolio</h3>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              The site you are reading. It is a responsive React interface with a dark and light theme, a typed introduction, certificate previews, and a contact form that opens the visitor&apos;s email app. It does not store messages.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {portfolioStack.map((tech) => (
                <span key={tech} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-end gap-3">
            <a href="#home" className="btn-solid">
              Back to introduction
            </a>
            <a href="#contact" className="btn-ghost">
              Contact
            </a>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              This page is the live version. A separate public repository for the portfolio is not published yet.
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  )
}

const ProductPreview = () => (
  <div className="relative min-h-[320px] bg-[#0b1020] p-5 sm:p-7" aria-hidden="true">
    <div className="absolute left-5 top-5 z-10 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
      Interface preview · not a screenshot
    </div>
    <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#10182e] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 text-xs text-white/50">VIMS · Operations</span>
      </div>
      <div className="grid grid-cols-[88px_1fr] sm:grid-cols-[120px_1fr]">
        <div className="space-y-2 border-r border-white/10 p-3 text-[11px] text-white/55">
          {['Dashboard', 'Policies', 'Claims', 'Payments'].map((item, index) => (
            <div key={item} className={`rounded-lg px-2 py-2 ${index === 0 ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : ''}`}>
              {item}
            </div>
          ))}
        </div>
        <div className="space-y-3 p-3 sm:p-4">
          <div className="grid grid-cols-3 gap-2">
            {['Policies', 'Claims', 'Payments'].map((label) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-2">
                <p className="font-heading text-sm text-white sm:text-base">{label}</p>
                <p className="mt-2 h-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />
              </div>
            ))}
          </div>
          <div className="space-y-2 rounded-xl border border-white/10 p-3">
            {['Policy record', 'Claim with documents', 'Payment status'].map((row) => (
              <div key={row} className="flex items-center justify-between gap-3 text-[11px] text-white/70">
                <span>{row}</span>
                <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default Projects
