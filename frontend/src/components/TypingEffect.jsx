import { useEffect, useState } from 'react'

const TypingEffect = ({ texts, className = '' }) => {
  const [displayText, setDisplayText] = useState(texts[0] ?? '')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(texts[0]?.length ?? 0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduced(media.matches)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    if (reduced || texts.length === 0) return undefined
    const current = texts[textIndex]
    const atEnd = !isDeleting && charIndex === current.length
    const atStart = isDeleting && charIndex === 0
    const delay = atEnd ? 1600 : isDeleting ? 36 : 72

    const timeout = setTimeout(() => {
      if (atEnd) {
        setIsDeleting(true)
        return
      }
      if (atStart) {
        setIsDeleting(false)
        setTextIndex((index) => (index + 1) % texts.length)
        return
      }
      const next = isDeleting ? charIndex - 1 : charIndex + 1
      setCharIndex(next)
      setDisplayText(current.slice(0, next))
    }, delay)

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, reduced, textIndex, texts])

  return (
    <span className={className}>
      <span className="text-gradient">{reduced ? texts[0] : displayText}</span>
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-cyan-400 align-middle" style={{ height: '0.9em' }} aria-hidden="true" />
      <span className="sr-only">{texts.join(', ')}</span>
    </span>
  )
}

export default TypingEffect
