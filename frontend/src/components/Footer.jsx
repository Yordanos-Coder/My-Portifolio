import { Mail } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { site } from '../data/site'

const Footer = () => {
  const links = [
    { href: site.github, label: 'GitHub', icon: FiGithub, external: true },
    { href: site.linkedin, label: 'LinkedIn', icon: FiLinkedin, external: true },
    { href: `mailto:${site.email}`, label: 'Email', icon: Mail, external: false },
  ]

  return (
    <footer className="border-t border-[var(--border)] px-5 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-heading text-2xl italic">{site.fullName}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">© {new Date().getFullYear()} · {site.role}</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-4 text-sm text-[var(--muted)]" aria-label="Footer">
          <a href="#projects" className="hover:text-violet-600 dark:hover:text-violet-300">Work</a>
          <a href="#education" className="hover:text-violet-600 dark:hover:text-violet-300">Education</a>
          <a href="#certificates" className="hover:text-violet-600 dark:hover:text-violet-300">Certifications</a>
          <a href="#contact" className="hover:text-violet-600 dark:hover:text-violet-300">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="focus-ring rounded-full border border-[var(--border)] p-2 transition hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-300"
              aria-label={link.label}
            >
              <link.icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
