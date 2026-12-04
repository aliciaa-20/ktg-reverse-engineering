import { createContext, useContext, useState } from 'react'

// Bag + wishlist state shared by the navbar and every product card.
const ShopContext = createContext(null)

export function ShopProvider({ children }) {
  const [bag, setBag] = useState([]) // product ids, repeats allowed
  const [wishlist, setWishlist] = useState([])

  const addToBag = (id) => setBag((b) => [...b, id])
  const toggleWishlist = (id) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))

  return (
    <ShopContext.Provider value={{ bag, wishlist, addToBag, toggleWishlist }}>
      {children}
    </ShopContext.Provider>
  )
}

export const useShop = () => useContext(ShopContext)
