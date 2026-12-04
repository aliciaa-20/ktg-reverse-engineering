import { createContext, useContext, useEffect, useState } from 'react'

// Bag, wishlist and the (simulated) account, shared by the navbar, cards and the cart/wishlist/auth pages.
// Everything is kept in localStorage so a refresh keeps the bag and the signed-in user.
const ShopContext = createContext(null)

// Demo account shown on the sign-in page; registered accounts are added next to it (front-end only).
const DEMO_USER = { name: 'Arjun', email: 'arjun@example.com', password: 'User@123' }

function usePersisted(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

// one bag line per product + colour + variant; `custom` carries name/price for things that are not
// catalogue products (a PC Builder build)
const lineKey = (id, color, variant) => [id, color, variant].filter(Boolean).join('|')

export function ShopProvider({ children }) {
  const [bag, setBag] = usePersisted('nexora-bag', [])
  const [wishlist, setWishlist] = usePersisted('nexora-wishlist', [])
  const [users, setUsers] = usePersisted('nexora-users', [DEMO_USER])
  const [user, setUser] = usePersisted('nexora-user', null)

  const addToBag = (id, { qty = 1, color, variant, custom } = {}) => {
    const key = lineKey(id, color, variant)
    setBag((b) =>
      b.some((l) => l.key === key)
        ? b.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        : [...b, { key, id, qty, color, variant, custom }],
    )
  }
  const setQty = (key, qty) => setBag((b) => b.map((l) => (l.key === key ? { ...l, qty: Math.max(1, qty) } : l)))
  const removeFromBag = (key) => setBag((b) => b.filter((l) => l.key !== key))
  const clearBag = () => setBag([])
  const bagCount = bag.reduce((n, l) => n + l.qty, 0)

  const toggleWishlist = (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))

  // return an error message, or null on success
  const signIn = (email, password) => {
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!found || found.password !== password) return 'Invalid email or password.'
    setUser({ name: found.name, email: found.email })
    return null
  }
  const register = ({ name, email, phone, password }) => {
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) return 'An account with this email already exists.'
    const u = { name: name.trim(), email: email.trim(), phone, password }
    setUsers((list) => [...list, u])
    setUser({ name: u.name, email: u.email })
    return null
  }
  const signOut = () => setUser(null)

  return (
    <ShopContext.Provider
      value={{ bag, bagCount, addToBag, setQty, removeFromBag, clearBag, wishlist, toggleWishlist, user, signIn, register, signOut }}
    >
      {children}
    </ShopContext.Provider>
  )
}

export const useShop = () => useContext(ShopContext)
