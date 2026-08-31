import { useEffect, useState } from 'react'

const roles = [
  'Software Engineer',
  'React.js Developer',
  'Web Developer',
  'TypeScript Enthusiast',
]

const Typed = () => {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = roles[index]
    const speed = deleting ? 35 : 75

    if (!deleting && text === full) {
      const pause = setTimeout(() => setDeleting(true), 1400)
      return () => clearTimeout(pause)
    }

    if (deleting && text === '') {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % roles.length)
      return undefined
    }

    const timer = setTimeout(() => {
      const next = deleting
        ? full.slice(0, text.length - 1)
        : full.slice(0, text.length + 1)
      setText(next)
    }, speed)

    return () => clearTimeout(timer)
  }, [text, deleting, index])

  return (
    <div className="TypeEffect">
      <span>{text}</span>
      <span className="cursor">|</span>
    </div>
  )
}

export default Typed
