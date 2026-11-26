import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import type { Game } from "@/content"

export interface CartItem {
  game: Game
  qty: number
}

interface StoreState {
  cart: CartItem[]
  favorites: string[]
  drawerOpen: boolean
  addToCart: (game: Game) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  toggleFavorite: (id: string) => void
  setDrawerOpen: (open: boolean) => void
  cartCount: number
  cartTotal: number
}

const Ctx = createContext<StoreState | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("disketa_cart") || "[]")
    } catch {
      return []
    }
  })
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("disketa_favs") || "[]")
    } catch {
      return []
    }
  })
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem("disketa_cart", JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem("disketa_favs", JSON.stringify(favorites))
  }, [favorites])

  const value = useMemo<StoreState>(() => {
    const addToCart = (game: Game) =>
      setCart((prev) => {
        const found = prev.find((i) => i.game.id === game.id)
        if (found) return prev.map((i) => (i.game.id === game.id ? { ...i, qty: i.qty + 1 } : i))
        return [...prev, { game, qty: 1 }]
      })
    const removeFromCart = (id: string) => setCart((prev) => prev.filter((i) => i.game.id !== id))
    const clearCart = () => setCart([])
    const toggleFavorite = (id: string) =>
      setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
    return {
      cart,
      favorites,
      drawerOpen,
      addToCart,
      removeFromCart,
      clearCart,
      toggleFavorite,
      setDrawerOpen,
      cartCount: cart.reduce((s, i) => s + i.qty, 0),
      cartTotal: cart.reduce((s, i) => s + i.qty * i.game.price, 0),
    }
  }, [cart, favorites, drawerOpen])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useStore outside StoreProvider")
  return ctx
}
