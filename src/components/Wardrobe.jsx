import { products } from '../data/content'
import TicketCard from './TicketCard'
import { useReveal } from '../hooks/useReveal'

export default function Wardrobe() {
  const [headRef, headInView] = useReveal()

  return (
    <section id="wardrobe" className="py-20 sm:py-28 px-[6vw] sm:px-[5vw]">
      <div ref={headRef} className={`reveal ${headInView ? 'in-view' : ''} max-w-[640px] mb-9 sm:mb-14`}>
        <span className="font-mono text-xs tracking-[3px] text-gold uppercase mb-3.5 block">
          Wardrobe Department
        </span>
        <h2 className="font-display text-[32px] sm:text-[clamp(36px,5vw,64px)] tracking-wide leading-none mb-3.5">
          Tees, ticket-stamped.
        </h2>
        <p className="text-creamDim text-[14px] sm:text-[15.5px] leading-relaxed">
          Heavyweight 240gsm cotton, oversized fit, single-collection print runs. Each stub is your proof
          of admission.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px] sm:gap-[30px]">
        {products.map((p) => (
          <TicketCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
