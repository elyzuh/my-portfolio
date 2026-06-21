import { useEffect, useRef } from 'react'
import './GradientRail.css'

/**
 * The page's signature element: a vertical gradient ramp fixed to the
 * left edge, the same violet -> magenta -> coral -> amber ramp every
 * section borrows its accent from. A thumb tracks scroll position,
 * so reading the page top to bottom is literally scrubbing through
 * the gradient — the same motion Katrina makes dragging a stop along
 * a gradient slider in Figma.
 */
export default function GradientRail() {
  const thumbRef = useRef(null)
  const tickingRef = useRef(false)

  useEffect(() => {
    const updateThumb = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0
      if (thumbRef.current) {
        thumbRef.current.style.top = `${Math.min(Math.max(progress, 0), 1) * 100}%`
      }
      tickingRef.current = false
    }

    const onScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true
        window.requestAnimationFrame(updateThumb)
      }
    }

    updateThumb()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="gradient-rail" aria-hidden="true">
      <div className="gradient-rail__track" />
      <div className="gradient-rail__thumb" ref={thumbRef} />
    </div>
  )
}
