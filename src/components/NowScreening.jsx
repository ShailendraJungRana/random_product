import { collections } from '../data/content'
import PosterCard from './PosterCard'
import { useReveal } from '../hooks/useReveal'

export default function NowScreening() {
  const [headRef, headInView] = useReveal()

  return (
    <section id="screening" className="py-20 sm:py-28 px-[6vw] sm:px-[5vw]">
      <div ref={headRef} className={`reveal ${headInView ? 'in-view' : ''} max-w-[640px] mb-10 sm:mb-14`}>
        <span className="font-mono text-xs tracking-[3px] text-gold uppercase mb-3.5 block">
          Now Screening
        </span>
        <h2 className="font-display text-[32px] sm:text-[clamp(36px,5vw,64px)] tracking-wide leading-none mb-3.5">
          Four stories. Four wardrobes.
        </h2>
        <p className="text-creamDim text-[14px] sm:text-[15.5px] leading-relaxed">
          Every collection is built around an original in-house film universe — the artwork below is our
          own poster language, not stills from any real release.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-[22px]">
        {collections.map((c) => (
          <PosterCard key={c.id} collection={c} />
        ))}
      </div>
    </section>
  )
}
