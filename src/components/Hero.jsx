import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-[82vh] sm:min-h-[92vh] flex flex-col items-center justify-center text-center px-[6vw] sm:px-[5vw] pt-8 pb-14 sm:pb-20 overflow-hidden bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(124,31,44,0.35),transparent_70%),linear-gradient(180deg,#14100F_0%,#100d0c_100%)]">
      <span
        className="font-mono text-[10.5px] sm:text-xs tracking-[2px] sm:tracking-[4px] text-gold uppercase mb-5 flex items-center gap-2.5 sm:gap-3 opacity-0 animate-fadeUp"
        style={{ animationDelay: '0.2s' }}
      >
        <span className="w-6 sm:w-[30px] h-px bg-goldDim" />
        Est. reel no. 001 — limited runs only
        <span className="w-6 sm:w-[30px] h-px bg-goldDim" />
      </span>

      <h1
        className="font-display leading-[0.92] tracking-wide text-cream text-[46px] sm:text-[clamp(56px,11vw,148px)] opacity-0 animate-fadeUp"
        style={{ animationDelay: '0.35s', textShadow: '0 0 40px rgba(227,168,87,0.15)' }}
      >
        WEAR THE
        <span className="block text-gold">STORY.</span>
      </h1>

      <p
        className="max-w-[100%] sm:max-w-[480px] mt-6 text-creamDim text-[14.5px] sm:text-base leading-relaxed opacity-0 animate-fadeUp"
        style={{ animationDelay: '0.55s' }}
      >
        Apparel and keepsakes pulled straight from fictional frames — heavyweight tees and cast-metal
        keyrings for people who remember every scene.
      </p>

      <div
        className="mt-9 flex flex-col sm:flex-row gap-4 w-full sm:w-auto opacity-0 animate-fadeUp"
        style={{ animationDelay: '0.75s' }}
      >
        <a
          href="#wardrobe"
          className="ticket-btn font-mono text-[13px] tracking-wide bg-gold text-[#1a1310] font-bold px-8 py-4 text-center transition-transform hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(227,168,87,0.25)] inline-flex items-center justify-center gap-2"
        >
          ADMIT ONE — SHOP TEES <ArrowRight size={14} />
        </a>
        <a
          href="#props"
          className="font-mono text-[13px] tracking-wide bg-transparent text-cream border border-cream/35 px-7 py-4 text-center transition-colors hover:border-gold hover:text-gold"
        >
          Browse the Prop Room
        </a>
      </div>
    </section>
  )
}
