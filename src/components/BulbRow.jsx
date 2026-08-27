import { useEffect, useRef, useState } from 'react'

export default function BulbRow() {
  const rowRef = useRef(null)
  const [count, setCount] = useState(20)

  useEffect(() => {
    const recalc = () => {
      const width = rowRef.current?.clientWidth ?? window.innerWidth
      const spacing = window.innerWidth <= 640 ? 14 : 24
      setCount(Math.max(10, Math.floor(width / spacing)))
    }
    recalc()
    let timer
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(recalc, 150)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div ref={rowRef} className="flex justify-between px-2 sm:px-4">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-goldDim animate-chase"
          style={{ animationDelay: `${i * 0.08}s` }}
        />
      ))}
    </div>
  )
}
