import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = (product) => {
    setItems((prev) => [...prev, { ...product, cartId: `${product.id}-${Date.now()}` }])
    setIsOpen(false) // keep the drawer closed on add; the button gives its own feedback
  }

  const removeItem = (cartId) => {
    setItems((prev) => prev.filter((item) => item.cartId !== cartId))
  }

  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)

  const total = useMemo(() => items.reduce((sum, item) => sum + item.price, 0), [items])

  const value = {
    items,
    count: items.length,
    total,
    addItem,
    removeItem,
    isOpen,
    openCart,
    closeCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
