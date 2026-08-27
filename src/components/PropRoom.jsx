import { keyrings } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export default function PropRoom() {
  const [headRef, headInView] = useReveal()

  return (
    <section id="props" className="py-20 sm:py-28 px-[6vw] sm:px-[5vw] bg-bgAlt border-y border-gold/[0.14]">
      <div ref={headRef} className={`reveal ${headInView ? 'in-view' : ''} max-w-[640px] mb-9 sm:mb-14`}>
        <span className="font-mono text-xs tracking-[3px] text-gold uppercase mb-3.5 block">
          Prop Room
        </span>
        <h2 className="font-display text-[32px] sm:text-[clamp(36px,5vw,64px)] tracking-wide leading-none mb-3.5">
          Keyrings from the set.
        </h2>
        <p className="text-creamDim text-[14px] sm:text-[15.5px] leading-relaxed">
          Cast-metal keepsakes, one per story. Small enough for a pocket, heavy enough to remember.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-[30px]">
        {keyrings.map((k, i) => (
          <div key={k.id} className="text-center">
            <div className="w-0.5 h-6 sm:h-[26px] bg-gold/40 mx-auto" />
            <div
              className={`w-[84px] h-[84px] sm:w-[100px] sm:h-[100px] mx-auto rounded-full bg-gradient-to-br ${k.ring} flex items-center justify-center relative shadow-[0_20px_30px_-14px_rgba(0,0,0,0.6)] origin-top animate-sway`}
              style={{ animationDelay: `${i * -1.1}s` }}
            >
              <span className="absolute -top-2 w-4 h-4 rounded-full border-[3px] border-bg/70 bg-transparent" />
              <span className="font-display text-xs tracking-wide text-bg/75">{k.initials}</span>
            </div>
            <div className="mt-4 text-sm font-semibold text-cream">{k.name}</div>
            <div className="font-mono text-xs text-goldDim mt-1">${k.price.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
