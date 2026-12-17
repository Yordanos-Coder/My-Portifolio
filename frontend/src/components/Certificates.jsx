import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ExternalLink, X } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { certificates } from '../data/site'

const Certificates = () => {
  const ref = useRef(null)
  const closeRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [selectedCert, setSelectedCert] = useState(null)

  useEffect(() => {
    if (!selectedCert) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCert(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selectedCert])

  return (
    <section id="certificates" className="px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <SectionHeader
          index="06"
          kicker="Certifications"
          title="Verified"
          accent="learning"
          copy="Cisco Cybersecurity, Udacity AI Fundamentals, and intermediate digital literacy. Open a card to view the certificate."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, idx) => (
            <motion.button
              key={cert.title}
              type="button"
              onClick={() => setSelectedCert(cert)}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.08 }}
              className="focus-ring group surface overflow-hidden text-left"
            >
              <img
                src={cert.image}
                alt=""
                className="h-48 w-full bg-white object-contain transition duration-500 group-hover:scale-[1.02]"
              />
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-widest text-violet-600 dark:text-violet-300">{cert.issuer}</p>
                <h3 className="mt-2 font-heading text-2xl">{cert.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-[var(--muted)]">{cert.description}</p>
                <p className="mt-3 text-xs text-[var(--muted)]">{cert.date}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {selectedCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-3xl border border-white/10 bg-[#070712]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setSelectedCert(null)}
                className="focus-ring absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white"
                aria-label="Close certificate"
              >
                <X size={18} />
              </button>
              <img
                src={selectedCert.image}
                alt={`${selectedCert.title} certificate awarded to Yordanos Enawgaw`}
                className="max-h-[70vh] w-full bg-white object-contain"
              />
              <div className="p-6 text-white">
                <h3 className="font-heading text-2xl">{selectedCert.title}</h3>
                <p className="mt-1 text-sm text-violet-300">{selectedCert.issuer}</p>
                {selectedCert.partner ? <p className="mt-1 text-xs text-white/50">{selectedCert.partner}</p> : null}
                <p className="mt-3 text-sm text-white/70">{selectedCert.description}</p>
                <p className="mt-2 text-xs text-white/45">{selectedCert.date}</p>
                {selectedCert.id ? <p className="mt-2 text-xs text-white/40">Certificate ID {selectedCert.id}</p> : null}
                {selectedCert.verify ? (
                  <a
                    href={selectedCert.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid mt-5"
                  >
                    <ExternalLink size={16} />
                    Udacity confirmation
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Certificates
