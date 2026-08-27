import { footerColumns, rollItems } from '../data/content'

export default function Footer() {
  const roll = [...rollItems, ...rollItems]

  return (
    <footer className="bg-[#0c0a09] pt-14 sm:pt-[70px] pb-8 px-[6vw] sm:px-[5vw] border-t border-gold/[0.12]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-10 sm:mb-[60px]">
        <div>
          <div className="font-display text-2xl tracking-wide mb-3.5">SCENE STEALERS</div>
          <p className="text-[13px] text-creamDim max-w-[260px] leading-relaxed">
            Movie-story apparel and keepsakes, cut from original fictional universes. Every stub tells a
            story.
          </p>
        </div>

        {footerColumns.map((col) => (
          <div key={col.heading}>
            <h5 className="font-mono text-[11px] tracking-[2px] text-goldDim uppercase mb-4">
              {col.heading}
            </h5>
            <ul className="list-none m-0 p-0 flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[13.5px] text-creamDim hover:text-gold transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="overflow-hidden border-t border-cream/[0.08] pt-6">
        <div className="flex gap-[60px] whitespace-nowrap w-max font-mono text-[11.5px] tracking-[2px] text-creamDim animate-rollScroll">
          {roll.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
