import { useEffect, useState } from 'react'
import { Search, ShoppingBag, Menu } from 'lucide-react'
import { navLinks } from '../data/content'
import { useCart } from '../context/CartContext'

export default function Header({ onBurgerClick }) {
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-[500] flex items-center justify-between bg-bg/80 backdrop-blur-md border-b border-gold/15 transition-[padding] duration-300 px-[5vw] ${
        scrolled ? 'py-3' : 'py-[18px]'
      }`}
    >
      <div className="font-display text-lg sm:text-2xl tracking-[3px] flex items-center gap-2">
        <svg viewBox="0 0 24 20" className="w-5 h-4 shrink-0" fill="none">
          <path d="M2 8h20v10a1 1 0 01-1 1H3a1 1 0 01-1-1V8z" fill="#E3A857" />
          <path d="M2 4l19-2 1 5-20 2z" fill="#F1E6D2" />
        </svg>
        SCENE&nbsp;STEALERS
      </div>

      <nav className="hidden md:block">
        <ul className="flex gap-9 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link text-[13px] tracking-[1.5px] uppercase text-creamDim hover:text-cream transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-4 sm:gap-5">
        <button aria-label="Search" className="hidden sm:flex text-cream">
          <Search size={18} />
        </button>
        <button aria-label="Open cart" onClick={openCart} className="relative flex text-cream">
          <ShoppingBag size={19} />
          <span
            className={`absolute -top-2 -right-2.5 bg-maroonBright text-cream font-mono text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center transition-transform duration-300 ${
              count > 0 ? 'scale-100' : 'scale-0'
            }`}
          >
            {count}
          </span>
        </button>
        <button aria-label="Open menu" onClick={onBurgerClick} className="flex md:hidden text-cream">
          <Menu size={20} />
        </button>
      </div>
    </header>
  )
}
