import { useEffect, useState } from 'react'

const words = [
  'Web Designer',
  'Web Developer',
  'Artist'
]

export default function TypewriterText() {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentWord.substring(0, text.length + 1))

          if (text === currentWord) {
            setTimeout(() => setIsDeleting(true), 1500)
          }
        } else {
          setText(currentWord.substring(0, text.length - 1))

          if (text === '') {
            setIsDeleting(false)
            setWordIndex((prev) => (prev + 1) % words.length)
          }
        }
      },
      isDeleting ? 60 : 120
    )

    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIndex])

  return (
    <span className="hero__typewriter">
      {text}
      <span className="hero__cursor">|</span>
    </span>
  )
}