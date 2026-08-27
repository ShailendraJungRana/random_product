import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="text-center py-20 sm:py-28 px-[6vw] sm:px-[5vw] bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(124,31,44,0.3),transparent_70%)] border-t border-gold/[0.18]">
      <h2 className="font-display text-[32px] sm:text-[clamp(32px,5vw,54px)] tracking-wide mb-3">
        Get the next reel first.
      </h2>
      <p className="text-creamDim mb-7">One email when a new story drops. No trailers, no spam.</p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row max-w-[420px] mx-auto gap-2.5 sm:gap-0 sm:border sm:border-cream/25"
      >
        <input
          type="email"
          required
          disabled={submitted}
          value={submitted ? "Thanks — you're on the list." : email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="flex-1 bg-transparent border border-cream/25 sm:border-none px-4 py-3.5 text-cream placeholder:text-creamDim outline-none text-sm"
        />
        <button
          type="submit"
          className="bg-gold border-none px-5 sm:px-[22px] py-3.5 font-mono text-xs tracking-wide font-bold text-[#1a1310]"
        >
          Notify Me
        </button>
      </form>
    </section>
  )
}
