import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItems, sectionIds, site } from '../data/site'

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      let current = sectionIds[0]
      sectionIds.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      })
      setActive(`#${current}`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const ThemeButton = () => (
    <button
      type="button"
      onClick={() => setDarkMode(!darkMode)}
      className="focus-ring rounded-full p-2 text-[var(--muted)] transition hover:text-[var(--text)]"
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed z-50 w-full px-4 pt-4"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-300 sm:px-4 ${
          scrolled || isOpen
            ? 'border-[var(--border)] bg-[var(--bg)]/85 shadow-lg shadow-violet-950/10'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#home" className="focus-ring flex items-center gap-2.5 rounded-full sm:gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-blue-600 font-heading text-sm italic text-white">
            YE
          </span>
          <span className="font-heading text-xl italic">{site.firstName}</span>
        </a>

        <div className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-full px-2.5 py-2 text-sm font-medium transition-colors ${
                active === item.href
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <ThemeButton />
          <a href={site.cv} download className="btn-ghost !px-4 !py-2">
            Resume
          </a>
          <a href="#contact" className="btn-solid !px-4 !py-2">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <ThemeButton />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="focus-ring rounded-full p-2"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-3 max-w-6xl rounded-3xl border border-[var(--border)] bg-paper/95 p-3 shadow-xl backdrop-blur-xl dark:bg-ink/95 xl:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm font-medium hover:bg-violet-500/10"
              >
                {item.label}
              </a>
            ))}
            <a href={site.cv} download onClick={() => setIsOpen(false)} className="btn-ghost mt-2 w-full">
              Download CV
            </a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="btn-solid mt-2 w-full">
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
