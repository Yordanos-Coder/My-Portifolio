import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { site } from '../data/site'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [status, setStatus] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)
    const href = `mailto:${site.email}?subject=${encodeURIComponent(formData.subject)}&body=${body}`
    setStatus('Opening your email app with this message filled in.')
    window.location.href = href
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const fieldClass =
    'focus-ring mt-1.5 w-full rounded-2xl border border-[var(--border)] bg-transparent px-4 py-3'

  return (
    <section id="contact" className="px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <SectionHeader
          index="07"
          kicker="Contact"
          title="Let’s talk about"
          accent="the work"
          copy={`${site.availability}. Based in ${site.location}, ${site.timezone}.`}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="space-y-4"
          >
            {[
              { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
              { icon: Phone, label: 'Phone', value: site.phone, href: site.phoneHref },
              { icon: MapPin, label: 'Location', value: `${site.location} · ${site.timezone}` },
            ].map((item) => (
              <div key={item.label} className="surface flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/15 to-cyan-400/15 text-violet-600 dark:text-violet-300">
                  <item.icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-[var(--muted)]">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="focus-ring break-all rounded font-medium hover:text-violet-600 dark:hover:text-violet-300">{item.value}</a>
                  ) : (
                    <p className="font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">GitHub</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">LinkedIn</a>
              <a href={`mailto:${site.email}`} className="btn-ghost">Email</a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="surface space-y-4 p-6 md:p-8"
          >
            <label className="block text-sm font-medium">
              Name
              <input type="text" name="name" value={formData.name} onChange={handleChange} autoComplete="name" required className={fieldClass} />
            </label>
            <label className="block text-sm font-medium">
              Email
              <input type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" required className={fieldClass} />
            </label>
            <label className="block text-sm font-medium">
              Subject
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} required className={fieldClass} />
            </label>
            <label className="block text-sm font-medium">
              Message
              <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" className={`${fieldClass} resize-none`} />
            </label>
            <button type="submit" className="btn-solid w-full">
              <Send size={16} /> Send email
            </button>
            <p className="text-center text-xs text-[var(--muted)]" role="status">
              {status || 'Opens your mail app with this message filled in. Nothing is stored on a server.'}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
