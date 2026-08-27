import { X } from 'lucide-react'
import { navLinks } from '../data/content'

export default function MobileNav({ isOpen, onClose }) {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[480] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <nav
        className={`fixed top-0 right-0 h-full w-[78vw] max-w-[320px] bg-bgAlt border-l border-gold/25 z-[490] pt-[90px] pb-10 px-2 transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="absolute top-5 right-5 text-cream"
        >
          <X size={22} />
        </button>
        <ul className="list-none m-0 p-0 flex flex-col">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-cream/10">
              <a
                href={link.href}
                onClick={onClose}
                className="block py-[18px] px-6 font-display text-[22px] tracking-wide text-cream active:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
