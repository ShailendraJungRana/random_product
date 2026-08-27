import { ArrowRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export default function PosterCard({ collection }) {
  const [ref, inView] = useReveal()

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'in-view' : ''} group relative aspect-[16/10] sm:aspect-[2/3] rounded-[2px] overflow-hidden border border-cream/[0.08] cursor-pointer flex flex-col justify-end p-5 sm:p-[22px] transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-2.5 hover:scale-[1.015] hover:shadow-[0_30px_50px_-20px_rgba(0,0,0,0.7)]`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${collection.gradient} opacity-90`} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0807] to-90%" />

      <span className="relative z-10 font-mono text-[10.5px] tracking-[2px] uppercase text-gold mb-2.5">
        {collection.tag}
      </span>
      <h3 className="relative z-10 font-display text-[26px] sm:text-[30px] leading-[0.98] tracking-wide text-cream mb-1.5">
        {collection.title[0]}
        <br />
        {collection.title[1]}
      </h3>
      <p className="relative z-10 text-[12.5px] text-creamDim mb-3.5 leading-snug">{collection.blurb}</p>
      <span className="relative z-10 font-mono text-[11.5px] tracking-wide text-cream inline-flex items-center gap-1.5 border-b border-gold pb-0.5 w-fit transition-all group-hover:gap-3 group-hover:text-gold">
        Shop the Reel <ArrowRight size={13} />
      </span>
    </div>
  )
}
