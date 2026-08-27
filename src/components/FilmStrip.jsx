import { useEffect, useState } from 'react'

export default function FilmStrip() {
  const [count, setCount] = useState(30)

  useEffect(() => {
    const recalc = () => setCount(Math.ceil(window.innerWidth / 40) + 10)
    recalc()
    let timer
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(recalc, 150)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const holes = Array.from({ length: count })

  return (
    <div className="h-8 sm:h-[34px] bg-[#0c0a09] relative overflow-hidden border-y border-gold/15">
      <div className="flex gap-6 absolute top-1/2 -translate-y-1/2 animate-reelScroll">
        {[...holes, ...holes].map((_, i) => (
          <div key={i} className="w-3.5 h-3.5 rounded-[3px] bg-bg shadow-[inset_0_0_0_2px_rgba(227,168,87,0.18)]" />
        ))}
      </div>
    </div>
  )
}
