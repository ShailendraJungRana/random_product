import { frames } from '../data/content'
import { useReveal } from '../hooks/useReveal'

function Frame({ frame }) {
  const [ref, inView] = useReveal()
  return (
    <div ref={ref} className={`reveal ${inView ? 'in-view' : ''} relative pb-12 sm:pb-14 last:pb-0`}>
      <span className="absolute -left-[30px] sm:-left-10 top-1 w-3 h-3 rounded-full bg-gold shadow-[0_0_0_4px_#14100F,0_0_0_5px_rgba(227,168,87,0.3)]" />
      <span className="font-mono text-[11px] text-goldDim tracking-[2px]">{frame.num}</span>
      <h3 className="font-display text-2xl sm:text-[28px] tracking-wide mt-1.5 mb-2">{frame.title}</h3>
      <p className="text-creamDim text-[14px] sm:text-[14.5px] leading-relaxed max-w-[560px] m-0">
        {frame.body}
      </p>
    </div>
  )
}

export default function BehindSeams() {
  const [headRef, headInView] = useReveal()

  return (
    <section id="seams" className="py-20 sm:py-28 px-[6vw] sm:px-[5vw]">
      <div ref={headRef} className={`reveal ${headInView ? 'in-view' : ''} max-w-[640px] mb-10 sm:mb-14`}>
        <span className="font-mono text-xs tracking-[3px] text-gold uppercase mb-3.5 block">
          Behind the Seams
        </span>
        <h2 className="font-display text-[32px] sm:text-[clamp(36px,5vw,64px)] tracking-wide leading-none">
          How a reel becomes a wardrobe.
        </h2>
      </div>

      <div className="relative pl-[30px] sm:pl-10">
        <div className="absolute left-1.5 top-1.5 bottom-1.5 w-0.5 bg-[repeating-linear-gradient(180deg,#B98A48_0_6px,transparent_6px_14px)]" />
        {frames.map((frame) => (
          <Frame key={frame.num} frame={frame} />
        ))}
      </div>
    </section>
  )
}
