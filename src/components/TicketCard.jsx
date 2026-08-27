import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function TicketCard({ product }) {
  const { addItem } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 900)
  }

  return (
    <div className="bg-bgCard border border-cream/[0.08] flex flex-col transition-transform duration-300 hover:-translate-y-1.5 hover:border-gold/35">
      <div
        className={`relative flex items-center justify-center aspect-[16/9] sm:aspect-[4/3] bg-gradient-to-br ${product.art} overflow-hidden`}
      >
        <div className="absolute w-6 h-6 top-2.5 left-2.5 border-t-2 border-l-2 border-gold opacity-50" />
        <div className="absolute w-6 h-6 bottom-2.5 right-2.5 border-b-2 border-r-2 border-gold opacity-50" />
        <div className="font-display text-[15px] tracking-wide text-cream/85 text-center px-5">
          {product.tag}
        </div>
      </div>

      <div className="perforation" />

      <div className="p-5 pt-[18px] flex flex-col gap-2 flex-1">
        <span className="font-mono text-[10.5px] text-goldDim tracking-wide">{product.code}</span>
        <h4 className="font-semibold text-[16.5px] text-cream m-0">{product.name}</h4>
        <p className="text-[12.5px] text-creamDim leading-snug m-0">{product.desc}</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-mono text-base font-bold text-cream">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            className={`add-btn-fill border border-goldDim text-gold font-mono text-[11.5px] tracking-wide px-4 py-[9px] transition-colors hover:text-bg hover:border-gold ${
              justAdded ? 'animate-punch' : ''
            }`}
          >
            {justAdded ? 'ADDED ✓' : 'ADD TO CART'}
          </button>
        </div>
      </div>
    </div>
  )
}
