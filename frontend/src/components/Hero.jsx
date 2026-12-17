import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Mail } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { site, typingRoles } from '../data/site'
import TypingEffect from './TypingEffect'

const Hero = () => {
  const socialLinks = [
    { icon: FiGithub, href: site.github, label: 'GitHub' },
    { icon: FiLinkedin, href: site.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${site.email}`, label: 'Email' },
  ]

  const stats = [
    { value: '3.67', label: 'CGPA / 4.00' },
    { value: 'MERN', label: 'Capstone stack' },
    { value: 'UTC+3', label: 'Addis Ababa' },
  ]

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 sm:px-6">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Open to junior roles and remote work
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="mb-4 text-sm font-medium tracking-wide text-[var(--muted)]"
          >
            <TypingEffect texts={typingRoles} />
            <span className="mx-2 text-violet-400">·</span>
            {site.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-6xl font-normal leading-[0.92] sm:text-7xl lg:text-[6.4rem]"
          >
            {site.firstName}
            <br />
            <span className="italic text-gradient">{site.lastName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--muted)] md:text-xl"
          >
            Computer Science graduate from Debre Tabor University. I build React interfaces, Node APIs, and MongoDB systems that a team can actually operate.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href="#projects" className="btn-solid">
              View selected work
              <ArrowDownRight size={18} />
            </a>
            <a href={site.cv} download className="btn-ghost">
              <Download size={18} />
              Download CV
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={18} />
              Contact
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.38 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-3"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="surface px-2 py-3 text-center sm:px-3">
                <p className="font-heading text-2xl">{stat.value}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)] sm:text-[11px]">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.46 }}
            className="mt-8 flex gap-3"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-violet-600 dark:hover:text-violet-300"
              >
                <social.icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.16, duration: 0.55 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-6 rounded-[2.4rem] bg-gradient-to-br from-violet-500/30 via-blue-500/10 to-cyan-400/20 blur-2xl" />
          <figure className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-2 shadow-2xl shadow-violet-950/20">
            <img
              src="/images/profile.jpg"
              alt="Portrait of Yordanos Enawgaw Dagnaw"
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[center_18%] bg-[#0b1b3a]"
            />
            <figcaption className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#070712]/80 p-4 text-white backdrop-blur-md">
              <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-300">Debre Tabor University</p>
              <p className="mt-1 font-heading text-xl italic">BSc Computer Science · CGPA 3.67</p>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
