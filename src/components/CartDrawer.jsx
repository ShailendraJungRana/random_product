import { X, Ticket } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, removeItem } = useCart()

  return (
    <>
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-black/60 backdrop-blur-[2px] z-[900] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <div
        className={`fixed top-0 right-0 h-full w-[380px] max-w-[100vw] bg-bgAlt border-l border-gold/25 z-[901] flex flex-col transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-[22px] border-b border-cream/10">
          <h3 className="font-display text-[22px] tracking-wide m-0">Your Reel</h3>
          <button aria-label="Close cart" onClick={closeCart} className="text-cream">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-[18px]">
          {items.length === 0 ? (
            <div className="text-center mt-16 text-creamDim text-[13.5px]">
              <Ticket className="mx-auto mb-3.5 opacity-50" size={34} />
              Your reel is empty.
              <br />
              Add a tee or a keyring to begin.
            </div>
          ) : (
            items.map((item) => (
              <div key={item.cartId} className="flex gap-3.5 items-center">
                <div className={`w-[52px] h-[52px] rounded shrink-0 bg-gradient-to-br ${item.art ?? 'from-gold to-maroon'}`} />
                <div className="flex-1">
                  <h5 className="m-0 mb-1 text-[13.5px]">{item.name}</h5>
                  <span className="font-mono text-[11.5px] text-goldDim">{item.code ?? item.id}</span>
                </div>
                <span className="font-mono text-[13px]">${item.price.toFixed(2)}</span>
                <button
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeItem(item.cartId)}
                  className="text-creamDim hover:text-maroonBright transition-colors ml-1"
                >
                  <X size={15} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="px-6 py-[22px] border-t border-cream/10">
          <div className="flex justify-between font-mono text-sm mb-4">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="w-full bg-gold border-none py-4 font-mono text-[12.5px] tracking-wide font-bold text-[#1a1310]">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  )
}
