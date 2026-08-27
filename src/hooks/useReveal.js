import { useEffect, useRef, useState } from 'react'

/**
 * Fades + slides an element in once it scrolls into view.
 * Usage: const [ref, inView] = useReveal(); <div ref={ref} className={`reveal ${inView ? 'in-view' : ''}`}>
 */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(node)
        }
      },
      { threshold }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}
